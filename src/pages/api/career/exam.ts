import type { APIRoute } from 'astro';
import { first, run } from '../../../server/db';
import { readBody, ok, fail } from '../../../server/response';
import { str } from '../../../server/validate';
import { uid } from '../../../server/ids';
import { rateLimit } from '../../../server/ratelimit';
import { careerContext, isEnrolled, certCode } from '../../../server/career/core';
import { EXAMS } from '../../../server/career/exams';
import { CAREER } from '../../../config/career';
import { COURSE_CONTENT, CERT_PREFIX } from '../../../courses/index';
export const prerender = false;
// Grades the final exam on the server and issues a certificate on a pass.
// Only the score and the modules to revise are returned, never the answer key.
export const POST: APIRoute = async ({ locals, request }) => {
  try {
    const { db, user } = await careerContext(locals, request);
    if (!user) return fail('Please log in', 401);
    const b = await readBody(request);
    const slug = str(b.course, 80);
    const exam = EXAMS[slug];
    const content = COURSE_CONTENT[slug];
    if (!exam || !content) return fail('Exam not found', 404);
    if (!(await isEnrolled(db, user.id, slug))) return fail('Not enrolled', 403);
    // Limits stop anyone working out the key by trial and error: 3 attempts an hour, 6 a day, per course.
    if (!(await rateLimit(db, 'exam:' + user.id + ':' + slug, 3, 3600000))) return fail('You have used 3 attempts this hour. Revise the modules listed, then try again in an hour.', 429);
    if (!(await rateLimit(db, 'examday:' + user.id + ':' + slug, 6, 86400000))) return fail('You have used today’s 6 attempts for this exam. Revise the modules listed and try again tomorrow.', 429);
    const answers: any[] = Array.isArray(b.answers) ? b.answers : [];
    if (answers.length !== exam.length) return fail('Please answer every question');
    let score = 0;
    const weak = new Set<string>();
    exam.forEach((q, i) => { if (Number(answers[i]) === q.a) score++; else weak.add(q.m); });
    const pct = Math.round((score / exam.length) * 100);
    const passed = pct >= CAREER.passMark;
    await run(db, 'INSERT INTO career_exam_attempts (id,user_id,course_slug,score,total,passed,created_at) VALUES (?,?,?,?,?,?,?)',
      [uid('att'), user.id, slug, score, exam.length, passed ? 1 : 0, Date.now()]);
    const review = content.modules.filter((m) => weak.has(m.id)).map((m) => m.title);
    let code: string | null = null;
    if (passed) {
      const existing: any = await first(db, 'SELECT * FROM career_certificates WHERE user_id=? AND course_slug=?', [user.id, slug]);
      const name = str(b.name, 60) || user.name || user.email;
      if (existing) {
        code = existing.code;
        if (pct > existing.score) await run(db, 'UPDATE career_certificates SET score=? WHERE code=?', [pct, code]);
      } else {
        code = certCode(CERT_PREFIX[slug] || 'CRUX');
        await run(db, 'INSERT INTO career_certificates (code,user_id,course_slug,name,score,issued_at) VALUES (?,?,?,?,?,?)', [code, user.id, slug, name, pct, Date.now()]);
      }
    }
    // A failed attempt only gets a 10-point band, so the exact score cannot be used to work out the answer key.
    if (!passed) return ok({ passed: false, band: Math.floor(pct / 10) * 10, passMark: CAREER.passMark, review, total: exam.length });
    return ok({ score, total: exam.length, pct, passed, passMark: CAREER.passMark, review, code });
  } catch (e) {
    console.log('[career:exam]', String(e));
    return fail('Could not grade the exam. Please try again.', 500);
  }
};
