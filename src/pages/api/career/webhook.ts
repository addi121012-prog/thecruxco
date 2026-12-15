import type { APIRoute } from 'astro';
import { getDB } from '../../../server/db';
import { ensureCareerSchema, razorpayConfig, hmacHex, safeEqual, settleOrder, failOrder } from '../../../server/career/core';
export const prerender = false;
// Razorpay webhook (events: payment.captured, order.paid, payment.failed). Enrols the buyer even if
// they closed the browser before the checkout page could confirm.
export const POST: APIRoute = async ({ locals, request }) => {
  const rz = razorpayConfig(locals);
  if (!rz.webhookSecret) return new Response('not configured', { status: 503 });
  const raw = await request.text();
  const sig = request.headers.get('x-razorpay-signature') || '';
  if (!safeEqual(await hmacHex(rz.webhookSecret, raw), sig)) return new Response('bad signature', { status: 400 });
  try {
    const evt = JSON.parse(raw);
    const pay = evt?.payload?.payment?.entity;
    const ord = evt?.payload?.order?.entity;
    const orderId = ord?.id || pay?.order_id;
    if ((evt.event === 'payment.captured' || evt.event === 'order.paid') && orderId) {
      const db = getDB(locals);
      await ensureCareerSchema(db);
      await settleOrder(db, orderId, pay?.id || null, typeof pay?.amount === 'number' ? pay.amount : null);
    } else if (evt.event === 'payment.failed' && orderId) {
      const db = getDB(locals);
      await ensureCareerSchema(db);
      await failOrder(db, orderId);
    }
    return new Response('ok');
  } catch (e) {
    console.log('[career:webhook]', String(e));
    return new Response('error', { status: 500 });
  }
};
