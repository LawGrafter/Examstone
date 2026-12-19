# Examstone website (examstone.com)

Marketing site for Examstone: home page, exam pages, about, contact and policy pages.
The practice app itself lives in `../rapid-steno-exam` (moving to app.examstone.com later).

## Run locally

    npm install
    npm run dev        # http://localhost:3000

## Build

    npm run build      # writes a static site to /out

## Deploy on Railway

`railpack.json` tells Railway to run `npm run build` and then `node server.mjs`.
`server.mjs` (no extra packages) serves `/out`, redirects www and examstone.in to examstone.com,
sets cache and security headers, returns real 404s, and handles the contact form.

Railway service settings:
- Healthcheck path: `/healthz`
- Variables, for the contact form email: `NYLAS_API_KEY`, `NYLAS_GRANT_ID`, `NYLAS_API_URI`, `NYLAS_SENDER_EMAIL`
  (Railway blocks SMTP on Hobby, so Nylas is used there; SMTP_* is the local fallback)
  (same Gmail account as the Examstone app) and `CONTACT_TO` (info@rapidsteno.com).
  Copy them from your local `.env`, which is never committed.
  Optional: `CONTACT_WEBHOOK_URL` to also send each message as JSON to Make, Zapier or Google Sheets.
  Every message is also printed in the Railway deploy logs.

Test the production server locally: `npm run build && npm start`, then open http://localhost:3000.

netlify.toml is only used if the site is ever hosted on Netlify again.

## Where things live

| What | File |
|---|---|
| Brand, contact details, app URL | `lib/site.ts` |
| Exam cards and prices | `lib/exams.ts` (prices must match the app's `lib/exam-plan-catalog.ts`) |
| Home page FAQ | `lib/faqs.ts` |
| Home page sections | `app/page.tsx` |
| Home page interactions (mock test, marking demos) | `components/home-effects.js` |
| Styles | `app/globals.css` |
| Header and footer | `components/Header.tsx`, `components/Footer.tsx` |

When the app moves to app.examstone.com, change `appUrl` in `lib/site.ts`.
