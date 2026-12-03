# Best HR Solutions: employer-first redesign (overlay)

This archive mirrors your repo layout. Copy its contents over the repo root, then run the git steps below.

## Apply

```bash
git checkout main && git pull
git checkout -b feature/employer-first-redesign
# from the folder where you unzipped this archive:
cp -R best-hr-redesign/* /path/to/psk-services-73136-47909/
cd /path/to/psk-services-73136-47909
bun install            # no new dependencies are required
bun run build          # verify before committing
git add -A && git commit -m "Employer-first redesign: 20 country pages, 30 articles, new design system"
git push -u origin feature/employer-first-redesign
```
Then open a pull request into `main` on GitHub.

## Files overwritten (11)
`index.html`, `vite.config.ts`, `src/App.tsx`, `src/index.css`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/data/blogPosts.ts`, `src/pages/Index.tsx`, `src/pages/Blog.tsx`, `src/pages/BlogDetail.tsx`, `src/pages/NotFound.tsx`

## Files added
- `src/data/`: `company.ts`, `sectors.ts`, `countryTypes.ts`, `countriesGulf.ts`, `countriesEurope.ts`, `countries.ts`, `blogTypes.ts`, `blogGulf.ts`, `blogEurope.ts`
- `src/hooks/useSeo.ts`
- `src/components/`: `InquiryForm.tsx`, `siteParts.tsx`
- `src/pages/`: `Countries.tsx`, `CountryPage.tsx`, `Employers.tsx`, `About.tsx`, `Contact.tsx`

## Routes
`/`, `/employers`, `/countries`, `/countries/:slug` (20), `/blog`, `/blog/:slug` (30), `/about`, `/contact`.
`/services` and `/hire-for-{romania,croatia,cyprus,uae,qatar}` redirect to the new pages.
`/careers`, `/references`, `/booking`, `/auth`, `/admin/*` are unchanged but wrapped in a `legacy-dark` shell so they keep their original dark look.

## Backend
No schema change. All forms insert into the existing `manpower_inquiries` table. Job roles, source page and notes are stored in the `message` column.

## Now unused (delete after you confirm nothing else imports them)
`src/pages/HireFor.tsx`, `src/pages/Services.tsx`, `src/data/hireCountries.ts`, `src/components/ManpowerInquiryForm.tsx`, `HeroSection.tsx`, `TrustBar.tsx`, `ServiceCard.tsx`, `CaseStudies.tsx`, `BlogPost.tsx`. `TestimonialCard.tsx` may still be used by References.

## Before launch: fill in or verify
1. `src/data/company.ts`: add the street `address` and `registrationNo` (empty values are hidden).
2. Confirm the licence number (1190), email and WhatsApp number are current.
3. Re-verify every corridor status in `countriesGulf.ts` / `countriesEurope.ts` against current DoFE notices. Statuses are as researched in 2026 and can change.
4. Review legal and compliance wording (permit names, quotas, timelines) with your compliance officer. Timelines are indicative.
5. Add `/public/og-image.png` if missing.
