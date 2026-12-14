// Browser security headers and cross-site request checks, applied to every response the Worker produces.
// Static files get the same headers from public/_headers.

// Content-Security-Policy. Inline scripts and styles are still needed by the pages (theme switch, course data),
// so script-src keeps 'unsafe-inline'. Everything else is locked to this site plus the few services we use.
export const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://checkout.razorpay.com https://static.cloudflareinsights.com https://cdnjs.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://api.razorpay.com https://lumberjack.razorpay.com https://cloudflareinsights.com",
  "frame-src https://api.razorpay.com https://checkout.razorpay.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

export const SECURITY_HEADERS: Record<string, string> = {
  'content-security-policy': CSP,
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), usb=(), interest-cohort=()',
};

// Pages and APIs that carry a person's own data must never be stored by a shared cache.
const PRIVATE_PREFIXES = ['/api/', '/app', '/career/learn', '/career/checkout', '/career/account', '/career/certificate'];

export function withSecurityHeaders(res: Response, path: string): Response {
  let r = res;
  // Redirects and some adapter responses have immutable headers: copy if needed.
  try { r.headers.set('x-content-type-options', 'nosniff'); } catch { r = new Response(res.body, res); }
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) if (!r.headers.has(k)) r.headers.set(k, v);
  if (PRIVATE_PREFIXES.some((p) => path.startsWith(p)) && !path.startsWith('/career/certificate/')) {
    r.headers.set('cache-control', 'private, no-store');
  }
  return r;
}

// Rejects state-changing requests that come from another website. Browsers always send Origin on
// cross-site POSTs; server-to-server calls (the Razorpay webhook) send none and are checked by signature instead.
export function crossSiteBlocked(request: Request, url: URL): boolean {
  const m = request.method;
  if (m === 'GET' || m === 'HEAD' || m === 'OPTIONS') return false;
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try { return new URL(origin).host !== url.host; } catch { return true; }
}

// Makes JSON safe to place inside a <script> tag: no </script> break-out from user-supplied text.
export function safeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}
