# Update 3: accounting & payroll outsourcing, 21 new articles, cleanup

Full overlay again. Copy over the repo root, then:

```bash
bash scripts/cleanup-unused.sh          # preview what will be deleted
bash scripts/cleanup-unused.sh --apply  # delete old pages, components and unrelated photos
bun run build
```

## New in this update
- **Pages:** `/accounting-outsourcing`, `/accounting-outsourcing/{australia,new-zealand,europe,united-kingdom}`, `/payroll-nepal`. New "Accounting & Payroll" item in the header and footer, plus a homepage section.
- **Form:** `OutsourcingForm.tsx` saves to the same `manpower_inquiries` table (no database change). The email notifier labels these leads "accounting outsourcing".
- **Blog:** 52 articles now (was 30). Added 11 Accounting & Payroll articles and 10 deeper employer-hiring articles. Every article, old and new, has a "Key takeaways" box. New category filter "Accounting & Payroll".
- **Images:** the blog has no pictures. `cleanup-unused.sh` removes the old unrelated photos in `public/lovable-uploads` and the old components that used them.
- **Prerender/sitemap:** now 84 pages.
- **GROWTH-PLAYBOOK.md:** how to win accounting and payroll clients (targets, offer, outreach templates, 90-day plan, legal checks).

## Confirm before launch
- Software names on the accounting pages (Xero, MYOB, QuickBooks) describe what your accountants should be matched to. Only keep what your team can demonstrate.
- The "Compliance and boundaries" wording for Australia, NZ, UK and Europe is general information. Have your lawyer or CA review it.
- Re-apply the one-line `Skeleton` import fix in `src/pages/Careers.tsx` from update 2 if you have not yet.
