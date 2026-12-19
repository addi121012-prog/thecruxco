import type { APIRoute } from 'astro';
import { first } from '../../../server/db';
import { readBody, ok, fail } from '../../../server/response';
import { str } from '../../../server/validate';
import { careerContext, razorpayConfig, hmacHex, safeEqual, settleOrder, orderCourses } from '../../../server/career/core';
export const prerender = false;
// Called by the checkout page after Razorpay reports success. Verifies the signature, then enrols.
export const POST: APIRoute = async ({ locals, request }) => {
  try {
    const { db, user } = await careerContext(locals, request);
    if (!user) return fail('Please log in first', 401);
    const b = await readBody(request);
    const orderId = str(b.razorpay_order_id, 80), paymentId = str(b.razorpay_payment_id, 80), sig = str(b.razorpay_signature, 200);
    if (!orderId || !paymentId || !sig) return fail('Missing payment details', 400);
    const rz = razorpayConfig(locals);
    if (!rz.keySecret) return fail('Payments are not configured', 503);
    const expected = await hmacHex(rz.keySecret, `${orderId}|${paymentId}`);
    if (!safeEqual(expected, sig)) return fail('We could not verify this payment. If money was deducted, it will be confirmed automatically within a few minutes.', 400);
    const o: any = await first(db, 'SELECT * FROM career_orders WHERE rzp_order_id=? AND user_id=?', [orderId, user.id]);
    if (!o) return fail('Order not found', 404);
    await settleOrder(db, orderId, paymentId);
    return ok({ redirect: `/career/learn/${orderCourses(o.course_slug)[0] || ''}/?welcome=1` });
  } catch (e) {
    console.log('[career:verify]', String(e));
    return fail('Could not confirm the payment. Please refresh in a minute.', 500);
  }
};
