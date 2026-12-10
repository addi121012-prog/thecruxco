import type { APIRoute } from 'astro';
import { first } from '../../../../server/db';
import { readBody, fail } from '../../../../server/response';
import { email as vEmail, str, ValidationError } from '../../../../server/validate';
import { verifyPassword } from '../../../../server/crypto';
import { createSession, sessionCookie, isSecure } from '../../../../server/session';
import { rateLimit, clientIp } from '../../../../server/ratelimit';
import { careerContext } from '../../../../server/career/core';
import { safeNext } from '../../../../server/career/next';
export const prerender = false;
export const POST: APIRoute = async ({ locals, request }) => {
  try {
    const { db } = await careerContext(locals, request);
    if (!(await rateLimit(db, 'clogin:' + clientIp(request), 30, 600000))) return fail('Too many attempts. Please wait a few minutes and try again.', 429);
    const body = await readBody(request);
    const email = vEmail(body.email);
    const password = str(body.password, 200);
    const user: any = await first(db, 'SELECT * FROM users WHERE email=?', [email]);
    if (!user || !(await verifyPassword(password, user.password_hash))) return fail('Wrong email or password', 401);
    const s = await createSession(db, user.id);
    return new Response(JSON.stringify({ ok: true, redirect: safeNext(body.next) }), { status: 200, headers: { 'content-type': 'application/json', 'set-cookie': sessionCookie(s.id, isSecure(request)) } });
  } catch (e) {
    if (e instanceof ValidationError) return fail(e.message);
    return fail('Could not log in. Please try again.', 500);
  }
};
