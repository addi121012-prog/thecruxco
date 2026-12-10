import type { APIRoute } from 'astro';
import { first, run } from '../../../../server/db';
import { readBody, fail } from '../../../../server/response';
import { email as vEmail, str, ValidationError } from '../../../../server/validate';
import { hashPassword } from '../../../../server/crypto';
import { uid } from '../../../../server/ids';
import { createSession, sessionCookie, isSecure } from '../../../../server/session';
import { rateLimit, clientIp } from '../../../../server/ratelimit';
import { careerContext } from '../../../../server/career/core';
import { safeNext } from '../../../../server/career/next';
export const prerender = false;
export const POST: APIRoute = async ({ locals, request }) => {
  try {
    const { db } = await careerContext(locals, request);
    if (!(await rateLimit(db, 'csignup:' + clientIp(request), 15, 3600000))) return fail('Too many attempts. Please wait a while and try again.', 429);
    const body = await readBody(request);
    const email = vEmail(body.email);
    const password = str(body.password, 200);
    const name = str(body.name, 80);
    if (!name) return fail('Please enter your name');
    if (password.length < 8) return fail('Password must be at least 8 characters');
    const existing = await first(db, 'SELECT id FROM users WHERE email=?', [email]);
    if (existing) return fail('An account with this email already exists. Please log in.', 409);
    const userId = uid('usr');
    await run(db, 'INSERT INTO users (id,email,password_hash,name,created_at) VALUES (?,?,?,?,?)', [userId, email, await hashPassword(password), name, Date.now()]);
    const s = await createSession(db, userId);
    return new Response(JSON.stringify({ ok: true, redirect: safeNext(body.next) }), { status: 200, headers: { 'content-type': 'application/json', 'set-cookie': sessionCookie(s.id, isSecure(request)) } });
  } catch (e) {
    if (e instanceof ValidationError) return fail(e.message);
    console.log('[career:signup]', String(e));
    return fail('Could not create your account. Please try again.', 500);
  }
};
