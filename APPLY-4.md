# Update 4: Web3Forms email notifications

Copy over the repo root as before. Only three files changed:

| File | Change |
|---|---|
| `src/lib/leads.ts` | **new**: saves each enquiry to Supabase and emails it through Web3Forms |
| `src/components/InquiryForm.tsx` | now calls `submitLead(...)` |
| `src/components/OutsourcingForm.tsx` | now calls `submitLead(...)` |

## How it works
- One shared helper is used by **every** enquiry form on the site (homepage, `/contact`, `/employers`, all 20 country pages, every blog article, the accounting pages).
- On submit it does two things in parallel: (1) saves the lead to the `manpower_inquiries` table, (2) sends an email through Web3Forms to the inbox you verified.
- The visitor sees "Request received" if **either** succeeds, so a lead is never lost because one service is down. If both fail they see an error and a WhatsApp prompt.
- Each email subject says what it is, for example `New demand inquiry: Croatia – Acme Hotels (11–50 workers)`, and the body includes the page it came from. Press **Reply** in your inbox to answer the employer directly (their email is the reply-to).

## Your questions
- **Same form in several places: any problem?** No. The access key belongs to your email and website, not to one form. `/contact` and `/contact#request` are the same page; `#request` only scrolls down to the form. Every submission creates one email.
- **Do I paste the HTML snippet from Web3Forms?** No. Our forms are React forms, so the helper sends the same data to the same Web3Forms address in the background.
- **Is the key safe to show in code?** Web3Forms access keys are meant to be public; they can only send mail to your own verified inbox. The key is stored in `src/lib/leads.ts`. To change it later, set `VITE_WEB3FORMS_ACCESS_KEY` in your environment instead of editing code.

## Test (2 minutes)
1. Deploy, open `https://hrsolutions.com.np/contact#request`, submit a test enquiry.
2. Check the verified inbox (and spam the first time) for `New demand inquiry: ...`.
3. Repeat once from a country page and once from the accounting page.

## Notes
- **Do not set up the Resend webhook** (`notify-inquiry`) from update 2 at the same time; you would get two emails per lead. The function is still in the zip as an optional backup. You can ignore it.
- The old booking page (`/booking`) keeps its own email flow and is unchanged.
- Free Web3Forms plans have a monthly submission limit. Check your dashboard, and consider a paid plan if enquiries grow.
- Spam: the forms already include a hidden trap field. If spam appears, enable the captcha option in the Web3Forms dashboard and tell me, and I will add it to the forms.
