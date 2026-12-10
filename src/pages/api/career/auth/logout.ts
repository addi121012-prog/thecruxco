import type { APIRoute } from 'astro';
import { getDB } from '../../../../server/db';
import { destroySession, clearCookie, isSecure } from '../../../../server/session';
export const prerender = false;
async function out(locals: App.Locals, request: Request) {
  try { await destroySession(getDB(locals), request); } catch { /* ignore */ }
  return new Response(null, { status: 302, headers: { location: '/career/', 'set-cookie': clearCookie(isSecure(request)) } });
}
export const POST: APIRoute = ({ locals, request }) => out(locals, request);
export const GET: APIRoute = ({ locals, request }) => out(locals, request);
