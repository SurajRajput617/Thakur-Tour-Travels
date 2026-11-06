# Thakur Tour & Travels - taxi booking website

Next.js 14 (App Router) + TypeScript + PostgreSQL + Prisma + Razorpay (test mode).

## Status (read this first)
- Generated without access to the owner's original stylesheet. The look is a neutral mountain palette driven by CSS variables at the top of `src/app/globals.css`. Paste your existing colours and fonts there to match your current site.
- The code was type-checked, but **not run end to end** (no database, no Razorpay sandbox, no browser in the build environment). Follow the QA checklist below before going live.
- Payments stay off until you add Razorpay keys. Use **test keys** until Razorpay approves your live account.

## Setup
```bash
npm install
cp .env.example .env        # fill in values (see below)
npx prisma migrate dev --name init
npm run db:seed             # vehicles + routes (no fares)
npm run dev                 # http://localhost:3000  (also reachable on your LAN IP, port 3000)
```
You need a PostgreSQL database (local, Neon, Supabase, Railway...). Put its URL in `DATABASE_URL`.

## Environment variables
| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXT_PUBLIC_SITE_URL` | Public URL (sitemap, SEO) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp, digits only with country code, e.g. `91XXXXXXXXXX` |
| `ADMIN_PASSWORD` | Password for `/admin` |
| `ADMIN_SESSION_SECRET` | 32+ random chars (`openssl rand -hex 32`) |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay keys (test first) |
| `RAZORPAY_WEBHOOK_SECRET` | Secret you set when creating the webhook |
| `PAYMENT_ADVANCE_PERCENT` | % of fare collected online (default 100) |

## Pages
`/` Home, `/about`, `/fleet`, `/fleet/[slug]`, `/local-taxi`, `/outstation-taxi`, `/one-way-taxi`, `/round-trip-taxi`, `/airport-transfers`, `/services`, `/routes`, `/routes/[slug]`, `/booking`, `/booking/confirmation/[reference]`, `/contact`, `/faqs`, `/privacy-policy`, `/terms-and-conditions`, `/cancellation-refund-policy`, `/admin`.

## How it works
- **Booking**: form validates in the browser and again on the server (Zod). Past dates, return-before-pickup, invalid phone/email and passengers over vehicle capacity are rejected. A per-form idempotency key prevents duplicate bookings. Creates Customer + Booking with a reference like `TT-7K3M9QWA`, status `PENDING`.
- **Fare estimate**: shown only for **One way** bookings when the owner has entered a verified fare for that route + vehicle in `/admin`. Everything else says "to be confirmed by our team".
- **WhatsApp**: built with `https://wa.me/<number>?text=<encoded>`. The summary is shown on the review step and again on the confirmation page before the button opens WhatsApp. If no number is configured the button is hidden.
- **Payment** (only when fare is confirmed and keys exist): the server creates the Razorpay order using the fare from the database, the browser opens Razorpay Checkout, the server verifies the checkout signature, and the webhook (`/api/webhooks/razorpay`) independently verifies its signature and processes each event id once. Card details never touch this app.
- **Admin** (`/admin`): bookings and status, vehicle seats/luggage/fare/image/availability, verified route fares. Password + signed httpOnly cookie, login rate limited.

## Razorpay setup (test mode)
1. Razorpay Dashboard in **Test mode** -> API keys -> copy to `.env`.
2. Webhooks -> add `https://YOUR-DOMAIN/api/webhooks/razorpay` (use a tunnel such as ngrok while developing). Events: `payment.captured`, `payment.failed`, `refund.processed`. Set a secret and copy it to `RAZORPAY_WEBHOOK_SECRET`.
3. In `/admin` set a one-way fare for a route + vehicle, create a booking for it, and pay with Razorpay's test card/UPI details from their docs.
4. Go live only after the owner has Razorpay approval, filled in the cancellation/refund policy, and swapped to live keys.

## Deploy
Any Node host (Vercel, Railway, a VPS). Set the env vars, run `npx prisma migrate deploy` and `npm run db:seed` once, then `npm run build && npm start`. The in-memory rate limiter is per instance; use Redis if you run several.

## QA checklist (not yet performed)
- [ ] `npm run build` succeeds
- [ ] Every nav/footer link, button and form works; direct URL access and refresh work
- [ ] Create bookings for each trip type; check validation messages; double-click Confirm creates one booking
- [ ] WhatsApp message opens correctly with the right details
- [ ] Razorpay test: success, failure (retry), webhook delivery, duplicate webhook ignored
- [ ] Data persists after restarting the server
- [ ] Check at 320, 375, 425, 768, 1024, 1440 px for overflow and overlap
- [ ] Browser console and server logs clean

## Still needs the owner
- WhatsApp number (`NEXT_PUBLIC_WHATSAPP_NUMBER`)
- Verified fares per route + vehicle; starting fares per vehicle
- Confirm seats and luggage per vehicle (defaults in `src/data/fleet.ts` are guesses)
- Licensed photos of the real vehicles in `public/images/fleet/`
- Full postal address and map link (`src/config/site.ts`)
- Real customer reviews (`src/data/faqs.ts`); the reviews section stays hidden until added
- Confirm routes/pickup points (`src/data/routes.ts`) and whether toll/parking are extra
- Fill in Privacy, Terms and Cancellation/Refund policies (bracketed items) and have them reviewed
- Razorpay merchant account, live approval and webhook secret
- Your original CSS colours/fonts to replace the placeholder theme
