import type { APIRoute } from 'astro';
import { first, run } from '../../../server/db';
import { readBody, ok, fail } from '../../../server/response';
import { str } from '../../../server/validate';
import { rateLimit } from '../../../server/ratelimit';
import { careerContext, isEnrolled } from '../../../server/career/core';
export const prerender = false;
export const GET: APIRoute = async ({ locals, request, url }) => {
  const { db, user } = await careerContext(locals, request);
  if (!user) return fail('Please log in', 401);
  const slug = str(url.searchParams.get('course'), 80);
  const r: any = await first(db, 'SELECT data FROM career_progress WHERE user_id=? AND course_slug=?', [user.id, slug]);
  return ok({ data: r ? JSON.parse(r.data) : null });
};
export const PUT: APIRoute = async ({ locals, request }) => {
  try {
    const { db, user } = await careerContext(locals, request);
    if (!user) return fail('Please log in', 401);
    const b = await readBody(request);
    const slug = str(b.course, 80);
    if (!(await isEnrolled(db, user.id, slug))) return fail('Not enrolled', 403);
    if (!(await rateLimit(db, 'cprog:' + user.id, 240, 600000))) return fail('Saving too fast. Please slow down.', 429);
    // Keep only the fields the player uses, so the progress record cannot be used as free storage.
    const d: any = b.data && typeof b.data === 'object' ? b.data : {};
    const clean: any = { done: {}, ex: {}, quiz: {}, exA: {}, quizA: {}, cap: {}, last: str(d.last, 60) };
    const idOk = /^[A-Za-z0-9\-_]{1,40}$/;
    const idxOk = /^([0-9]|1[0-9])$/; // answer slots 0-19
    for (const k of ['done', 'ex']) if (d[k] && typeof d[k] === 'object') for (const [id, v] of Object.entries(d[k]).slice(0, 80)) if (idOk.test(id) && v) clean[k][id] = 1;
    if (d.quiz && typeof d.quiz === 'object') for (const [id, v] of Object.entries(d.quiz).slice(0, 40)) if (idOk.test(id)) clean.quiz[id] = Math.max(0, Math.min(10, Math.floor(Number(v)) || 0));
    // Chosen answers, so a finished exercise or checkpoint can be shown as the learner left it.
    // Shape is fixed here too: { a: { '0'..'19': 0..19 }, c: 0 | 1 }.
    for (const [key, cap] of [['exA', 80], ['quizA', 40]] as [string, number][]) {
      const src = d[key];
      if (!src || typeof src !== 'object') continue;
      for (const [id, v] of Object.entries<any>(src).slice(0, cap)) {
        if (!idOk.test(id) || !v || typeof v !== 'object') continue;
        const a: any = {};
        if (v.a && typeof v.a === 'object') {
          for (const [i, o] of Object.entries(v.a).slice(0, 20)) if (idxOk.test(i)) a[i] = Math.max(0, Math.min(19, Math.floor(Number(o)) || 0));
        }
        clean[key][id] = { a, c: v.c ? 1 : 0 };
      }
    }
    if (d.cap && typeof d.cap === 'object') {
      for (const k of ['s', 'st']) if (d.cap[k] && typeof d.cap[k] === 'object') { clean.cap[k] = {}; for (const [i, v] of Object.entries(d.cap[k]).slice(0, 12)) if (/^([0-9]|1[01])$/.test(i)) clean.cap[k][i] = Math.max(0, Math.min(3, Math.floor(Number(v)) || 0)); }
    }
    const data = JSON.stringify(clean);
    if (data.length > 60000) return fail('Progress too large', 413);
    await run(db, `INSERT INTO career_progress (user_id,course_slug,data,updated_at) VALUES (?,?,?,?)
      ON CONFLICT(user_id,course_slug) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at`, [user.id, slug, data, Date.now()]);
    return ok({});
  } catch (e) {
    console.log('[career:progress]', String(e));
    return fail('Could not save progress', 500);
  }
};
