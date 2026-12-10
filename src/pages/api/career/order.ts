import type { APIRoute } from 'astro';
import { run } from '../../../server/db';
import { readBody, ok, fail } from '../../../server/response';
import { str } from '../../../server/validate';
import { uid } from '../../../server/ids';
import { rateLimit } from '../../../server/ratelimit';
import { careerContext, isEnrolled, razorpayConfig, razorpayCreateOrder } from '../../../server/career/core';
import { getCourse, TIER_PRICING } from '../../../config/career';
export const prerender = false;
// Creates a Razorpay order for a course. The amount comes from the server-side catalog only.
export const POST: APIRoute = async ({ locals, request }) => {
  try {
    const { db, user } = await careerContext(locals, request);
    if (!user) return fail('Please log in first', 401);
    const course = getCourse(str((await readBody(request)).course, 80));
    if (!course || course.status !== 'live') return fail('Course not found', 404);
    if (await isEnrolled(db, user.id, course.slug)) return ok({ enrolled: true, redirect: `/career/learn/${course.slug}/` });
    if (!(await rateLimit(db, 'corder:' + user.id, 20, 3600000))) return fail('Too many attempts. Please wait a while and try again.', 429);
    const rz = razorpayConfig(locals);
    if (!rz.keyId || !rz.keySecret) return fail('Payments are being switched on. Please try again shortly.', 503, { notConfigured: true, devEnroll: !rz.isProd });
    const amount = TIER_PRICING[course.tier].price * 100;
    const id = uid('ord');
    const order = await razorpayCreateOrder(rz.keyId, rz.keySecret, amount, id.slice(0, 40), { user_id: user.id, course: course.slug, email: user.email });
    await run(db, 'INSERT INTO career_orders (id,user_id,course_slug,amount_paise,currency,rzp_order_id,status,created_at) VALUES (?,?,?,?,?,?,?,?)',
      [id, user.id, course.slug, amount, 'INR', order.id, 'created', Date.now()]);
    return ok({ keyId: rz.keyId, orderId: order.id, amount, currency: 'INR', course: course.title, name: user.name || '', email: user.email });
  } catch (e) {
    console.log('[career:order]', String(e));
    return fail('Could not start the payment. Please try again.', 500);
  }
};
