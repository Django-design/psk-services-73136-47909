# Update 2: SEO pre-rendering, lead notifications, fixes

This archive is a full overlay (same layout as before). Copy it over the repo root again; it includes update 1.

## What changed since the first zip
| Area | Files |
|---|---|
| WhatsApp number now +977 982-9997364 | `src/data/company.ts` |
| Shared page metadata (titles, descriptions, JSON-LD) | **new** `src/data/seoRoutes.ts`; all pages now read from it |
| Build-time pre-render of 56 pages | **new** `seoPrerender.ts`, `vite.config.ts` |
| Lead notification email | **new** `supabase/functions/notify-inquiry/index.ts`, `supabase/config.toml` |

## 1. One-line fix in an existing file (not in the zip)
`src/pages/Careers.tsx` uses `<Skeleton>` but never imports it, so `/careers` crashes while vacancies load. Add this line under the `Input` import:

```ts
import { Skeleton } from "@/components/ui/skeleton";
```

## 2. Pre-rendering
Nothing to configure. On `bun run build` the console prints `[seo-prerender] wrote 56 pages`, and `dist/` contains `countries/<slug>/index.html` and `blog/<slug>/index.html` with the right title, description, canonical URL, Open Graph tags, structured data and a short text summary. The React app still loads normally on top.
- Your host must serve `/countries/uae` from `countries/uae/index.html` (Cloudflare Pages, Netlify and Vercel do). If it does not, visitors still get the normal app; only the SEO benefit is lost.
- After deploying, view the page source of `/countries/romania` and confirm the `<title>` and `<h1>` are in the raw HTML.
- Social-preview images: add `public/og-image.png` (1200x630).

## 3. Lead notifications (needs about 10 minutes)
New inquiries are saved by the form as before. The new function emails your team and can also send a Telegram alert.

1. **Deploy the function**: `supabase functions deploy notify-inquiry` (or deploy through your Lovable / Supabase dashboard).
2. **Set secrets** (Supabase dashboard > Edge Functions > Secrets, or `supabase secrets set ...`):
   - `WEBHOOK_SECRET`: a long random string you invent (required)
   - `RESEND_API_KEY`: already set for `book-appointment`; the same key is reused
   - `RESEND_FROM`: already set or defaults to `Best HR Solutions <noreply@hrsolutions.com.np>`
   - `NOTIFY_TO`: optional, comma-separated recipients (default `admin@hrsolutions.com.np`)
   - `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`: optional, for instant phone alerts
3. **Create the webhook**: Supabase dashboard > Database > Webhooks > Create:
   - Table `manpower_inquiries`, event **Insert**
   - Type: Supabase Edge Function, function `notify-inquiry`, method POST
   - Add HTTP header `x-webhook-secret` with the same value as `WEBHOOK_SECRET`
4. **Test**: submit the form on `/contact`. You should get an email within seconds. If not, check Edge Functions > `notify-inquiry` > Logs.

Do not put the secret in code or in a migration file.

## Things I noticed in files I did not change (please decide)
- `supabase/functions/book-appointment/index.ts`: the customer confirmation email lists **hr@hera.com.np**, which looks like a leftover from another project.
- `src/pages/Booking.tsx` shows **admin@hrsolutions.com** (no `.np`), while the rest of the site uses **admin@hrsolutions.com.np**.
- `Booking.tsx`, `References.tsx` and `Careers.tsx` contain claims I cannot verify, for example in-house EU lawyers and former immigration officers, 24/7 support, "150+ workers deployed", "thousands of successful workers", and stock photos presented as client projects. Please verify or remove them. The new pages avoid such claims.
- `Careers.tsx` lists Canada, USA and Ireland as destinations. Confirm these are corridors you can lawfully serve.
