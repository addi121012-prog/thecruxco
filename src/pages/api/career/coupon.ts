import type { APIRoute } from 'astro';
import { readBody, ok, fail } from '../../../server/response';
import { str } from '../../../server/validate';
import { rateLimit, clientIp } from '../../../server/ratelimit';
import { careerContext, enrol, isEnrolled, claimCoupon } from '../../../server/career/core';
import { getEnv } from '../../../server/db';
import { getCourse, findCoupon, normaliseCode, COURSES } from '../../../config/career';
export const prerender = false;
// Applies a coupon. Every code here is 100% off, so a valid claim enrols straight away.
export const POST: APIRoute = async ({ locals, request }) => {
  try {
    const { db, user } = await careerContext(locals, request);
    if (!user) return fail('Please log in first', 401);
    const body = await readBody(request);
    const course = getCourse(str(body.course, 80));
    if (!course || course.status !== 'live') return fail('Course not found', 404);
    const code = normaliseCode(str(body.code, 40));
    const coupon = code ? findCoupon(code, String(getEnv(locals).TEAM_COUPON_CODE || '')) : null;
    // An all-courses code still has the other courses to grant, so owning this one is not the end of it.
    if (!(coupon && coupon.all) && (await isEnrolled(db, user.id, course.slug))) return ok({ redirect: `/career/learn/${course.slug}/` });
    if (!(await rateLimit(db, 'ccoupon:' + user.id, 15, 3600000))) return fail('Too many attempts. Please wait a while and try again.', 429);
    if (!code) return fail('Enter a coupon code');
    if (!coupon) return fail('That code is not valid. Check the spelling and try again.');
    // One network can claim at most 5 free seats a day, so a script cannot drain every seat with throwaway accounts.
    if (!(await rateLimit(db, 'cclaimip:' + clientIp(request), 5, 86400000))) return fail('Too many free-seat claims from this network today. Please try again tomorrow.', 429);
    const held = await claimCoupon(db, coupon.code, coupon.seats, user.id);
    if (!held) return fail(`All ${coupon.seats} free spots have been claimed. Thank you for the interest!`, 410);
    // Re-applying is safe: enrol() ignores a course already held, so a code with
    // `all` also picks up courses that went live after the first claim.
    const slugs = coupon.all ? COURSES.filter((c) => c.status === 'live').map((c) => c.slug) : [course.slug];
    for (const slug of slugs) await enrol(db, user.id, slug, null, 'coupon:' + coupon.code);
    return ok({ redirect: `/career/learn/${course.slug}/?welcome=1`, courses: slugs.length });
  } catch (e) {
    console.log('[career:coupon]', String(e));
    return fail('Could not apply the coupon. Please try again.', 500);
  }
};
