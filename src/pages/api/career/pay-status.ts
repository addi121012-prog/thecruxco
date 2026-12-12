import type { APIRoute } from 'astro';
import { razorpayConfig } from '../../../server/career/core';
export const prerender = false;
// Shows whether Razorpay is set up, without revealing any key. Used to confirm go-live.
export const GET: APIRoute = async ({ locals }) => {
  const rz = razorpayConfig(locals);
  const configured = !!(rz.keyId && rz.keySecret);
  const mode = !configured ? 'off' : rz.keyId.startsWith('rzp_live_') ? 'live' : rz.keyId.startsWith('rzp_test_') ? 'test' : 'unknown';
  return new Response(JSON.stringify({ configured, mode, webhook: !!rz.webhookSecret }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
};
