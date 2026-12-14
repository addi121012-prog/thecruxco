import { defineMiddleware } from 'astro:middleware';
import { getDB } from './server/db';
import { getSessionUser } from './server/session';
import { loadContext } from './server/workspace';
import { withSecurityHeaders, crossSiteBlocked } from './server/security';

export const onRequest = defineMiddleware(async (context, next) => {
  const { request, url } = context;
  if (crossSiteBlocked(request, url)) {
    return withSecurityHeaders(new Response(JSON.stringify({ ok: false, error: 'Cross-site request blocked' }), { status: 403, headers: { 'content-type': 'application/json' } }), url.pathname);
  }
  return withSecurityHeaders(await handle(context, next), url.pathname);
});

async function handle(context: Parameters<Parameters<typeof defineMiddleware>[0]>[0], next: Parameters<Parameters<typeof defineMiddleware>[0]>[1]) {
  const { locals, request, url } = context;
  const path = url.pathname;
  // The Crux Career routes load the session themselves (some work logged out, e.g. the webhook).
  if (path.startsWith('/api/career/')) return next();
  const needsRuntime = path.startsWith('/app') || path.startsWith('/api');
  if (!needsRuntime) return next();

  try {
    const db = getDB(locals);
    const su = await getSessionUser(db, request);
    if (su) {
      const ctx = await loadContext(db, su.user);
      locals.user = su.user;
      locals.member = ctx.member;
      locals.workspace = ctx.workspace;
      locals.trial = ctx.trial;
      locals.session = su.session;
    } else {
      locals.user = null;
    }
  } catch {
    locals.user = null;
  }

  const isAuthApi = path.startsWith('/api/auth/');
  if (!locals.user && !isAuthApi) {
    if (path.startsWith('/api/')) {
      return new Response(JSON.stringify({ ok: false, error: 'Not authenticated' }), { status: 401, headers: { 'content-type': 'application/json' } });
    }
    return context.redirect(`/login?next=${encodeURIComponent(path)}`);
  }
  if (locals.user && !locals.workspace && path.startsWith('/app') && path !== '/app/onboarding') {
    return context.redirect('/app/onboarding');
  }
  return next();
}
