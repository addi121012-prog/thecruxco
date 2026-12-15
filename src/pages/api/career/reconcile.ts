import type { APIRoute } from 'astro';
import { first } from '../../../server/db';
import { readBody, ok, fail } from '../../../server/response';
import { str } from '../../../server/validate';
import { rateLimit } from '../../../server/ratelimit';
import { careerContext, razorpayConfig, razorpayCapturedPayment, settleOrder, orderCourses } from '../../../server/career/core';
export const prerender = false;
// Safety net: if the browser could not confirm a payment and the webhook is late,
// the checkout page asks here. We check with Razorpay directly; nothing from the browser is trusted.
export const POST: APIRoute = async ({ locals, request }) => {
  try {
    const { db, user } = await careerContext(locals, request);
    if (!user) return fail('Please log in first', 401);
    if (!(await rateLimit(db, 'crecon:' + user.id, 20, 3600000))) return fail('Too many attempts. Please wait a while and try again.', 429);
    const orderId = str((await readBody(request)).orderId, 80);
    const o: any = await first(db, 'SELECT * FROM career_orders WHERE rzp_order_id=? AND user_id=?', [orderId, user.id]);
    if (!o) return fail('Order not found', 404);
    const redirect = `/career/learn/${orderCourses(o.course_slug)[0] || ''}/?welcome=1`;
    if (o.status === 'paid') return ok({ paid: true, redirect });
    const rz = razorpayConfig(locals);
    if (!rz.keyId || !rz.keySecret) return fail('Payments are not configured', 503);
    const p = await razorpayCapturedPayment(rz.keyId, rz.keySecret, orderId);
    if (!p) return ok({ paid: false });
    const settled = await settleOrder(db, orderId, p.id, p.amount);
    return ok({ paid: !!settled, redirect });
  } catch (e) {
    console.log('[career:reconcile]', String(e));
    return fail('Could not check the payment right now. Please refresh in a minute.', 500);
  }
};
