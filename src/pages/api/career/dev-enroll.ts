import type { APIRoute } from 'astro';
import { readBody, ok, fail } from '../../../server/response';
import { str } from '../../../server/validate';
import { careerContext, enrol, razorpayConfig } from '../../../server/career/core';
import { getCourse, FREE_PREVIEW } from '../../../config/career';
export const prerender = false;
// Shortcut that enrols without payment. Allowed in development, or on the live site
// while FREE_PREVIEW is on (see src/config/career.ts).
export const POST: APIRoute = async ({ locals, request }) => {
  const isProd = razorpayConfig(locals).isProd;
  if (isProd && !FREE_PREVIEW) return fail('Not available', 404);
  // Belt and braces: even if a setting is wrong, the live domain never gets the free shortcut.
  if (/(^|\.)thecruxco\.com$/i.test(new URL(request.url).hostname) && !FREE_PREVIEW) return fail('Not available', 404);
  const { db, user } = await careerContext(locals, request);
  if (!user) return fail('Please log in first', 401);
  const course = getCourse(str((await readBody(request)).course, 80));
  if (!course) return fail('Course not found', 404);
  await enrol(db, user.id, course.slug, null, isProd ? 'preview' : 'dev');
  return ok({ redirect: `/career/learn/${course.slug}/?welcome=1` });
};
