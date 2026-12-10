-- The Crux Career tables. Created automatically on first use by src/server/career/core.ts.
-- Kept here for reference or manual setup:
--   npx wrangler d1 execute thecrux-crm --remote --file=db/career.sql
CREATE TABLE IF NOT EXISTS career_orders (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, course_slug TEXT NOT NULL, amount_paise INTEGER NOT NULL, currency TEXT NOT NULL DEFAULT 'INR', rzp_order_id TEXT UNIQUE, rzp_payment_id TEXT, status TEXT NOT NULL DEFAULT 'created', created_at INTEGER NOT NULL, paid_at INTEGER);
CREATE INDEX IF NOT EXISTS idx_career_orders_user ON career_orders(user_id);
CREATE TABLE IF NOT EXISTS career_enrollments (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, course_slug TEXT NOT NULL, order_id TEXT, source TEXT NOT NULL DEFAULT 'payment', created_at INTEGER NOT NULL, UNIQUE (user_id, course_slug));
CREATE TABLE IF NOT EXISTS career_progress (user_id TEXT NOT NULL, course_slug TEXT NOT NULL, data TEXT NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, course_slug));
CREATE TABLE IF NOT EXISTS career_exam_attempts (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, course_slug TEXT NOT NULL, score INTEGER NOT NULL, total INTEGER NOT NULL, passed INTEGER NOT NULL, created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_career_attempts_user ON career_exam_attempts(user_id, course_slug);
CREATE TABLE IF NOT EXISTS career_certificates (code TEXT PRIMARY KEY, user_id TEXT NOT NULL, course_slug TEXT NOT NULL, name TEXT NOT NULL, score INTEGER NOT NULL, issued_at INTEGER NOT NULL, UNIQUE (user_id, course_slug));
