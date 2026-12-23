# The Crux Career: go-live checklist

## What ships
- `/career/`: USP, course catalog with launch-offer prices, syllabus, FAQ
- `/career/signup/`, `/career/login/`, `/career/forgot-password/`: learner accounts (same `users` table as before)
- `/career/checkout/<course>/`: login required, then Razorpay payment
- `/career/checkout/bundle/<bundle>/`: bundle checkout (enrols every course in the bundle). Turn off with `BUNDLE_CHECKOUT` in `src/config/career.ts`
- `/api/career/reconcile`: if the browser can't confirm a payment, checkout asks the server to check with Razorpay directly
- `/career/learn/<course>/`: course player, progress saved to D1 after every action
- `/career/certificate/<ID>/`: public certificate verification page
- `/terms/`, `/refund-policy/` (Razorpay asks for these during KYC)

Database tables are created automatically on first request (see `db/career.sql`).
Prices live only in `src/config/career.ts`.

## 1. Razorpay
1. Create an account at razorpay.com and submit KYC (live payments need approval).
2. Dashboard → Account & Settings → API Keys → generate keys (Test first, Live after approval).
3. Dashboard → Webhooks → add `https://thecruxco.com/api/career/webhook`
   with events `payment.captured`, `order.paid` and `payment.failed`. Set a webhook secret.

## 2. Cloudflare secrets (Workers → thecruxco → Settings → Variables and Secrets)
| Name | Value |
| --- | --- |
| `RAZORPAY_KEY_ID` | rzp_test_… / rzp_live_… |
| `RAZORPAY_KEY_SECRET` | key secret |
| `RAZORPAY_WEBHOOK_SECRET` | the webhook secret you set |

Until the keys are added, checkout shows "Payments are being switched on" and takes no money.

## 3. Optional
- `RESEND_API_KEY` so password-reset emails are actually sent.
- `TEAM_COUPON_CODE` (12 to 40 characters, no spaces): private code that unlocks every course for up to 25 people. Add it as a secret, never in the code. Without it, no team code works.

## Test locally
`APP_ENV="development"` in `.dev.vars` shows a "Test mode: enrol without paying" button on checkout.
It never appears in production (`APP_ENV=production` in wrangler.toml).
