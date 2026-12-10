import type { APIRoute } from 'astro';
import { first, run } from '../../../server/db';
import { readBody, ok, fail } from '../../../server/response';
import { str } from '../../../server/validate';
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
    const data = JSON.stringify(b.data ?? {});
    if (data.length > 60000) return fail('Progress too large', 413);
    await run(db, `INSERT INTO career_progress (user_id,course_slug,data,updated_at) VALUES (?,?,?,?)
      ON CONFLICT(user_id,course_slug) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at`, [user.id, slug, data, Date.now()]);
    return ok({});
  } catch (e) {
    console.log('[career:progress]', String(e));
    return fail('Could not save progress', 500);
  }
};
