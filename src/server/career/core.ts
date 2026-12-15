// The Crux Career: shared server helpers (schema, enrolments, HMAC, Razorpay).
import { getBundle, BUNDLE_PREFIX } from '../../config/career';
import { all, first, run, getEnv, getDB } from '../db';
import { getSessionUser } from '../session';
import { uid } from '../ids';

// ---- Schema -------------------------------------------------------------
// Tables are created on first use, so no manual migration step is needed.
// The same statements live in db/career.sql for reference.
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS career_orders (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL, course_slug TEXT NOT NULL,
    amount_paise INTEGER NOT NULL, currency TEXT NOT NULL DEFAULT 'INR',
    rzp_order_id TEXT UNIQUE, rzp_payment_id TEXT, status TEXT NOT NULL DEFAULT 'created',
    created_at INTEGER NOT NULL, paid_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS idx_career_orders_user ON career_orders(user_id)`,
  `CREATE TABLE IF NOT EXISTS career_enrollments (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL, course_slug TEXT NOT NULL,
    order_id TEXT, source TEXT NOT NULL DEFAULT 'payment', created_at INTEGER NOT NULL,
    UNIQUE (user_id, course_slug))`,
  `CREATE TABLE IF NOT EXISTS career_progress (
    user_id TEXT NOT NULL, course_slug TEXT NOT NULL, data TEXT NOT NULL,
    updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, course_slug))`,
  `CREATE TABLE IF NOT EXISTS career_exam_attempts (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL, course_slug TEXT NOT NULL,
    score INTEGER NOT NULL, total INTEGER NOT NULL, passed INTEGER NOT NULL, created_at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_career_attempts_user ON career_exam_attempts(user_id, course_slug)`,
  `CREATE TABLE IF NOT EXISTS career_certificates (
    code TEXT PRIMARY KEY, user_id TEXT NOT NULL, course_slug TEXT NOT NULL,
    name TEXT NOT NULL, score INTEGER NOT NULL, issued_at INTEGER NOT NULL,
    UNIQUE (user_id, course_slug))`,
  `CREATE TABLE IF NOT EXISTS career_coupon_claims (
    code TEXT NOT NULL, user_id TEXT NOT NULL, created_at INTEGER NOT NULL,
    PRIMARY KEY (code, user_id))`,
];

let schemaReady = false;
export async function ensureCareerSchema(db: any) {
  if (schemaReady) return;
  for (const sql of SCHEMA) await db.prepare(sql).run();
  schemaReady = true;
}

// ---- Enrolments ---------------------------------------------------------
export async function isEnrolled(db: any, userId: string, slug: string): Promise<boolean> {
  const r = await first(db, 'SELECT id FROM career_enrollments WHERE user_id=? AND course_slug=?', [userId, slug]);
  return !!r;
}
export async function enrolledSlugs(db: any, userId: string): Promise<string[]> {
  const rows = await all(db, 'SELECT course_slug FROM career_enrollments WHERE user_id=?', [userId]);
  return rows.map((r: any) => r.course_slug);
}
export async function enrol(db: any, userId: string, slug: string, orderId: string | null, source = 'payment') {
  await run(db, 'INSERT OR IGNORE INTO career_enrollments (id,user_id,course_slug,order_id,source,created_at) VALUES (?,?,?,?,?,?)',
    [uid('enr'), userId, slug, orderId, source, Date.now()]);
}

// Marks an order paid and enrols the buyer. Safe to call twice (browser + webhook).
export async function settleOrder(db: any, rzpOrderId: string, rzpPaymentId: string | null, paidPaise: number | null = null) {
  const o: any = await first(db, 'SELECT * FROM career_orders WHERE rzp_order_id=?', [rzpOrderId]);
  if (!o) return null;
  // Never enrol on a payment that is smaller than the price we asked for.
  if (paidPaise != null && paidPaise < o.amount_paise) { console.log('[career:settle] amount mismatch', rzpOrderId, paidPaise, o.amount_paise); return null; }
  if (o.status !== 'paid') {
    await run(db, "UPDATE career_orders SET status='paid', rzp_payment_id=COALESCE(?,rzp_payment_id), paid_at=? WHERE id=?", [rzpPaymentId, Date.now(), o.id]);
  }
  for (const slug of orderCourses(o.course_slug)) await enrol(db, o.user_id, slug, o.id);
  return o;
}

// Which course slugs an order unlocks: one course, or every course in a bundle.
export function orderCourses(courseSlug: string): string[] {
  if (courseSlug.startsWith(BUNDLE_PREFIX)) return getBundle(courseSlug.slice(BUNDLE_PREFIX.length))?.courses || [];
  return [courseSlug];
}

// Marks an order failed (only while it is still unpaid). Used by the payment.failed webhook.
export async function failOrder(db: any, rzpOrderId: string) {
  await run(db, "UPDATE career_orders SET status='failed' WHERE rzp_order_id=? AND status='created'", [rzpOrderId]);
}

// Asks Razorpay directly whether an order has a captured payment. Used when the browser
// confirmation failed and the webhook has not arrived yet.
export async function razorpayCapturedPayment(keyId: string, keySecret: string, rzpOrderId: string): Promise<{ id: string; amount: number } | null> {
  const res = await fetch(`https://api.razorpay.com/v1/orders/${encodeURIComponent(rzpOrderId)}/payments`, {
    headers: { authorization: 'Basic ' + btoa(`${keyId}:${keySecret}`) },
  });
  if (!res.ok) throw new Error('Razorpay lookup failed: ' + res.status);
  const data: any = await res.json().catch(() => ({}));
  const p = (data.items || []).find((x: any) => x && x.status === 'captured');
  return p ? { id: String(p.id), amount: Number(p.amount) } : null;
}

// ---- Launch coupon ----------------------------------------------------
export async function couponSeatsLeft(db: any, code: string, seats: number): Promise<number> {
  const r: any = await first(db, 'SELECT COUNT(*) AS n FROM career_coupon_claims WHERE code=?', [code]);
  return Math.max(0, seats - Number(r?.n || 0));
}
// Claims a seat for the user in one statement, so two people can never take the last seat.
// Returns true if the user holds a seat (new or earlier claim).
export async function claimCoupon(db: any, code: string, seats: number, userId: string): Promise<boolean> {
  await run(db, `INSERT OR IGNORE INTO career_coupon_claims (code,user_id,created_at)
    SELECT ?,?,? WHERE (SELECT COUNT(*) FROM career_coupon_claims WHERE code=?) < ?`, [code, userId, Date.now(), code, seats]);
  return !!(await first(db, 'SELECT 1 AS y FROM career_coupon_claims WHERE code=? AND user_id=?', [code, userId]));
}

// ---- Crypto -------------------------------------------------------------
const enc = new TextEncoder();
export async function hmacHex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}
export function safeEqual(a: string, b: string): boolean {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

// ---- Razorpay -----------------------------------------------------------
export function razorpayConfig(locals: App.Locals) {
  const env = getEnv(locals);
  return {
    keyId: String(env.RAZORPAY_KEY_ID || ''),
    keySecret: String(env.RAZORPAY_KEY_SECRET || ''),
    webhookSecret: String(env.RAZORPAY_WEBHOOK_SECRET || ''),
    isProd: String(env.APP_ENV || '') === 'production',
  };
}

export async function razorpayCreateOrder(keyId: string, keySecret: string, amountPaise: number, receipt: string, notes: Record<string, string>) {
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { authorization: 'Basic ' + btoa(`${keyId}:${keySecret}`), 'content-type': 'application/json' },
    body: JSON.stringify({ amount: amountPaise, currency: 'INR', receipt, notes }),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok || !data.id) throw new Error('Razorpay order failed: ' + (data?.error?.description || res.status));
  return data as { id: string; amount: number; currency: string };
}

// ---- Certificates -------------------------------------------------------
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function certCode(prefix: string): string {
  const b = crypto.getRandomValues(new Uint8Array(8));
  let s = '';
  for (const x of b) s += ALPHA[x % ALPHA.length];
  return `${prefix}-${s.slice(0, 4)}-${s.slice(4)}`;
}

// ---- Session helper -----------------------------------------------------
export async function careerContext(locals: App.Locals, request: Request) {
  const db = getDB(locals);
  await ensureCareerSchema(db);
  const su = await getSessionUser(db, request).catch(() => null);
  return { db, user: su ? su.user : null };
}
