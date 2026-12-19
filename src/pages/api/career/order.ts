import type { APIRoute } from 'astro';
import { run } from '../../../server/db';
import { readBody, ok, fail } from '../../../server/response';
import { str } from '../../../server/validate';
import { uid } from '../../../server/ids';
import { rateLimit } from '../../../server/ratelimit';
import { careerContext, isEnrolled, enrolledSlugs, razorpayConfig, razorpayCreateOrder } from '../../../server/career/core';
import { getCourse, getBundle, TIER_PRICING, BUNDLE_CHECKOUT, BUNDLE_PREFIX } from '../../../config/career';
export const prerender = false;
// Creates a Razorpay order for a course. The amount comes from the server-side catalog only.
export const POST: APIRoute = async ({ locals, request }) => {
  try {
    const { db, user } = await careerContext(locals, request);
    if (!user) return fail('Please log in first', 401);
    const body = await readBody(request);
    // What is being bought: one course, or a bundle. Prices come from the server-side catalog only.
    let itemSlug: string, title: string, amount: number, firstCourse: string;
    const bundle = body.bundle ? getBundle(str(body.bundle, 80)) : undefined;
    if (body.bundle) {
      if (!BUNDLE_CHECKOUT || !bundle) return fail('Bundle not found', 404);
      if (bundle.courses.some((s) => getCourse(s)?.status !== 'live')) return fail('This bundle is not open yet', 404);
      const owned = await enrolledSlugs(db, user.id);
      const already = bundle.courses.filter((s) => owned.includes(s));
      if (already.length === bundle.courses.length) return ok({ enrolled: true, redirect: `/career/learn/${bundle.courses[0]}/` });
      if (already.length) return fail(`You already own ${already.map((s) => getCourse(s)?.title).join(' and ')}. Buy the remaining courses on their own so you don't pay twice.`, 409);
      itemSlug = BUNDLE_PREFIX + bundle.slug; title = bundle.title + ' bundle'; amount = bundle.price * 100; firstCourse = bundle.courses[0];
    } else {
      const course = getCourse(str(body.course, 80));
      if (!course || course.status !== 'live') return fail('Course not found', 404);
      if (await isEnrolled(db, user.id, course.slug)) return ok({ enrolled: true, redirect: `/career/learn/${course.slug}/` });
      itemSlug = course.slug; title = course.title; amount = TIER_PRICING[course.tier].price * 100; firstCourse = course.slug;
    }
    // Razorpay rejects anything under 100 paise. Catalogue prices are far above this,
    // so a failure here means a price was misconfigured rather than a bad request.
    if (!Number.isInteger(amount) || amount < 100) {
      console.log('[career:order] bad amount', itemSlug, amount);
      return fail('This item is not purchasable right now.', 500);
    }
    if (!(await rateLimit(db, 'corder:' + user.id, 20, 3600000))) return fail('Too many attempts. Please wait a while and try again.', 429);
    const rz = razorpayConfig(locals);
    if (!rz.keyId || !rz.keySecret) return fail('Payments are being switched on. Please try again shortly.', 503, { notConfigured: true, devEnroll: !rz.isProd });
    const id = uid('ord');
    const order = await razorpayCreateOrder(rz.keyId, rz.keySecret, amount, id.slice(0, 40), { user_id: user.id, course: itemSlug, email: user.email });
    await run(db, 'INSERT INTO career_orders (id,user_id,course_slug,amount_paise,currency,rzp_order_id,status,created_at) VALUES (?,?,?,?,?,?,?,?)',
      [id, user.id, itemSlug, amount, 'INR', order.id, 'created', Date.now()]);
    return ok({ keyId: rz.keyId, orderId: order.id, amount, currency: 'INR', course: title, name: user.name || '', email: user.email, next: `/career/learn/${firstCourse}/` });
  } catch (e) {
    console.log('[career:order]', String(e));
    return fail('Could not start the payment. Please try again.', 500);
  }
};
