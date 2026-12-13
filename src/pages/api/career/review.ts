import type { APIRoute } from 'astro';
import { readBody, ok, fail, json } from '../../../server/response';
import { str } from '../../../server/validate';
import { rateLimit } from '../../../server/ratelimit';
import { all, first, run } from '../../../server/db';
import { uid } from '../../../server/ids';
import { careerContext } from '../../../server/career/core';
import { getCourse } from '../../../config/career';
export const prerender = false;

// Public list of approved reviews, newest first. Shows first name + last initial only.
export const GET: APIRoute = async ({ locals, request }) => {
  try {
    const { db } = await careerContext(locals, request);
    const rows = await all(db, "SELECT name, role, rating, body, course_slug, updated_at FROM career_reviews WHERE status='approved' ORDER BY updated_at DESC LIMIT 12");
    const reviews = rows.map((r: any) => ({
      name: shortName(r.name), role: r.role, rating: r.rating, body: r.body,
      course: getCourse(r.course_slug)?.title || '',
    }));
    return json({ ok: true, reviews }, 200, { 'cache-control': 'public, max-age=300' });
  } catch (e) {
    console.log('[career:reviews]', String(e));
    return json({ ok: true, reviews: [] });
  }
};

// A certificate holder writes or updates their review. Every save goes back to 'pending'
// so nothing appears on the site until it has been approved.
export const POST: APIRoute = async ({ locals, request }) => {
  try {
    const { db, user } = await careerContext(locals, request);
    if (!user) return fail('Please log in first', 401);
    const body = await readBody(request);
    const code = str(body.code, 40).toUpperCase();
    const cert: any = await first(db, 'SELECT * FROM career_certificates WHERE code=? AND user_id=?', [code, user.id]);
    if (!cert) return fail('Only the person who earned this certificate can review the course.', 403);
    if (!(await rateLimit(db, 'creview:' + user.id, 10, 3600000))) return fail('Too many attempts. Please try again later.', 429);
    const rating = Math.round(Number(body.rating));
    if (!(rating >= 1 && rating <= 5)) return fail('Choose a rating from 1 to 5 stars.');
    const text = str(body.body, 600).replace(/\s+/g, ' ');
    if (text.length < 20) return fail('Please write at least 20 characters.');
    const role = str(body.role, 80).replace(/\s+/g, ' ');
    const t = Date.now();
    await run(db, `INSERT INTO career_reviews (id,user_id,course_slug,cert_code,name,role,rating,body,status,created_at,updated_at)
      VALUES (?,?,?,?,?,?,?,?,'pending',?,?)
      ON CONFLICT(user_id, course_slug) DO UPDATE SET role=excluded.role, rating=excluded.rating, body=excluded.body,
        status='pending', updated_at=excluded.updated_at`,
      [uid('rev'), user.id, cert.course_slug, cert.code, cert.name, role, rating, text, t, t]);
    return ok({ message: 'Thank you! Your review will appear on the site once it has been checked.' });
  } catch (e) {
    console.log('[career:review]', String(e));
    return fail('Could not save your review. Please try again.', 500);
  }
};

function shortName(n: string): string {
  const parts = String(n || '').trim().split(/\s+/);
  if (parts.length < 2) return parts[0] || '';
  return `${parts[0]} ${parts[parts.length - 1][0]}.`;
}
