import type { APIRoute } from 'astro';
import { readBody, ok, fail } from '../../../server/response';
import { str } from '../../../server/validate';
import { careerContext, enrol, razorpayConfig } from '../../../server/career/core';
import { getCourse } from '../../../config/career';
export const prerender = false;
// Test-only shortcut that enrols without payment. Disabled when APP_ENV=production.
export const POST: APIRoute = async ({ locals, request }) => {
  if (razorpayConfig(locals).isProd) return fail('Not available', 404);
  const { db, user } = await careerContext(locals, request);
  if (!user) return fail('Please log in first', 401);
  const course = getCourse(str((await readBody(request)).course, 80));
  if (!course) return fail('Course not found', 404);
  await enrol(db, user.id, course.slug, null, 'dev');
  return ok({ redirect: `/career/learn/${course.slug}/?welcome=1` });
};
