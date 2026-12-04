// Accounting & payroll outsourcing from Nepal: services, markets, engagement models, FAQs.
export const OUTSOURCING_INDUSTRY = 'Accounting & Payroll Outsourcing';

export interface OutService { id: string; name: string; text: string; tasks: string[] }

export const outServices: OutService[] = [
  { id: 'bookkeeping', name: 'Bookkeeping & reconciliations', text: 'Daily and monthly bookkeeping kept current in your accounting system.', tasks: ['Bank, card and loan reconciliations', 'Transaction coding and journal entries', 'Month-end close checklists', 'Balance-sheet account reviews'] },
  { id: 'ap-ar', name: 'Accounts payable & receivable', text: 'Supplier bills paid on time and customer receipts matched and chased.', tasks: ['Invoice capture and approval routing', 'Payment-run preparation for your sign-off', 'Debtor statements and follow-up', 'Fee, deposit and refund tracking'] },
  { id: 'payroll', name: 'Payroll processing', text: 'Accurate, on-time payroll prepared to your rules and your jurisdiction’s reporting.', tasks: ['Timesheet and leave processing', 'Payslip and payroll-journal preparation', 'Superannuation / pension and statutory schedules prepared for filing', 'Payroll reconciliations to the ledger'] },
  { id: 'reporting', name: 'Management reporting', text: 'Clear monthly packs so owners and managers can decide quickly.', tasks: ['P&L, balance sheet and cash-flow packs', 'Budget-versus-actual analysis', 'KPI dashboards in your tools', 'Board and funder report preparation'] },
  { id: 'tax-support', name: 'Tax and compliance preparation support', text: 'Workpapers prepared for your registered tax professional to review and lodge.', tasks: ['GST / VAT workpapers and schedules', 'Year-end schedules and fixed-asset registers', 'Information requests and audit-file support', 'Document organisation for annual filings'] },
  { id: 'nepal-compliance', name: 'Nepal entity accounting & payroll', text: 'Accounting, payroll and statutory support for companies operating in Nepal.', tasks: ['Local bookkeeping and monthly closing', 'Payroll with tax-deducted-at-source and fund contributions', 'Preparation of periodic returns for your Nepali advisers', 'Local invoice and VAT record keeping'] },
];

export const engagementModels = [
  { name: 'Dedicated remote accountant', text: 'One or more accountants who work only on your books, in your systems and on your schedule. Best for steady monthly volume.' },
  { name: 'Back-office team for firms', text: 'A small team that works as an extension of an accounting practice, under your branding and your review. Best for firms with peak-season overflow.' },
  { name: 'Project or catch-up work', text: 'Fixed-scope work such as clean-ups, reconciliations backlog, system migrations or audit preparation.' },
  { name: 'Payroll bureau', text: 'Recurring payroll preparation with agreed cut-off dates and approvals, kept separate from bookkeeping if you prefer.' },
];

export const securityPractices = [
  'Confidentiality and non-disclosure agreements signed by every team member',
  'Access to your systems through your own logins with least-privilege roles, never shared passwords',
  'No client data stored on personal devices or removable media',
  'Written data-processing terms, including cross-border transfer clauses where privacy law requires them',
  'Documented review steps so every deliverable has a preparer and a reviewer',
];

export interface Market { slug: string; name: string; title: string; headline: string; intro: string; why: string[]; fit: string[]; overlap: string; compliance: string[]; faqs: { q: string; a: string }[] }

export const markets: Market[] = [
  {
    slug: 'australia',
    name: 'Australia',
    title: 'Outsource Accounting and Payroll to Nepal for Australian Firms, Colleges and SMEs',
    headline: 'Remote accountants in Nepal for Australian practices, colleges and businesses.',
    intro: 'Australian accounting practices and education providers face rising staff costs and seasonal peaks. A Nepal-based team works your Xero, MYOB or QuickBooks files while your registered agent stays in control of lodgement and advice.',
    why: ['A workable daily overlap with Sydney, Melbourne and Brisbane, especially with an early Nepali start', 'Strong accounting education base, including professional qualifications such as ACCA and the Institute of Chartered Accountants of Nepal', 'English-language work culture and familiarity with international accounting software', 'Flexible team size, so you can add capacity before BAS and year-end peaks'],
    fit: ['Accounting and bookkeeping practices needing back-office capacity', 'Private colleges and training providers: student-fee reconciliation, supplier payments, agent commissions and refunds tracking', 'SMEs, hospitality and retail groups with high transaction volumes', 'Not-for-profits needing grant acquittal workpapers and monthly packs'],
    overlap: 'Nepal Standard Time is UTC+5:45. During Australian daylight saving (AEDT, UTC+11) Sydney is 5 hours 15 minutes ahead, so a Nepali team working 9:00 to 18:00 shares about three hours of the Australian afternoon with you. Many teams start earlier to extend that window. Outside daylight saving (AEST, UTC+10) the gap is 4 hours 15 minutes.',
    compliance: ['Tax returns and BAS lodged for a fee must be handled by a suitably registered tax or BAS agent. Our team prepares and processes; your registered agent reviews, signs off and lodges.', 'Under the Privacy Act, your organisation stays accountable for personal information when it is handled offshore, so we agree data-handling terms in writing.', 'Single Touch Payroll and superannuation obligations stay with the employer or its agent; we prepare the data and schedules.'],
    faqs: [
      { q: 'Can your team lodge BAS or tax returns for us?', a: 'No. Lodgement and tax advice must come from your registered agent. Our accountants prepare workpapers and processing so your agent can review and lodge faster.' },
      { q: 'Which systems do you work in?', a: 'We work inside your existing software, typically Xero, MYOB or QuickBooks, using your own logins. Confirm your specific platform at scoping and we will match accountants to it.' },
      { q: 'Is a trial possible?', a: 'Yes. We recommend a paid pilot on a defined task, such as one month of reconciliations, so you can judge quality before scaling.' },
    ],
  },
  {
    slug: 'new-zealand',
    name: 'New Zealand',
    title: 'Outsource Accounting and Payroll to Nepal for New Zealand Firms and Businesses',
    headline: 'Back-office accounting capacity from Nepal for New Zealand practices and SMEs.',
    intro: 'New Zealand accounting firms and small businesses often struggle to hire locally. A remote Nepal-based team provides reliable bookkeeping, payroll preparation and reporting inside your existing systems.',
    why: ['A daytime overlap with New Zealand mornings and afternoons that is workable for handovers', 'Experience with cloud accounting platforms commonly used in New Zealand', 'Scalable capacity without local recruitment delays'],
    fit: ['Accounting practices with seasonal workload', 'Trades, hospitality and professional-services SMEs', 'Education providers and community organisations'],
    overlap: 'New Zealand is ahead of Nepal by roughly 6 hours 15 minutes during standard time and 7 hours 15 minutes during daylight saving, so teams typically agree a fixed handover window each day.',
    compliance: ['GST returns and tax filings remain the responsibility of your registered accountant or agent; we prepare the workpapers.', 'The Privacy Act expects reasonable safeguards when information is handled offshore; we sign data-handling terms before work begins.'],
    faqs: [
      { q: 'Do you handle payroll for New Zealand staff?', a: 'We prepare payroll data, payslips and schedules in your payroll system for your approval. You remain the employer and approver.' },
      { q: 'How quickly can a team start?', a: 'After scoping and a short pilot, onboarding typically takes a few weeks, depending on your systems and documentation. We confirm a timeline at the proposal stage.' },
    ],
  },
  {
    slug: 'europe',
    name: 'Europe',
    title: 'Outsource Accounting to Nepal for European Companies and Agencies',
    headline: 'Remote accounting support from Nepal for European SMEs, agencies and practices.',
    intro: 'European companies increasingly pair a local statutory accountant with an offshore team that handles the volume work: accounts payable, reconciliations, payroll preparation and management reporting.',
    why: ['Morning overlap with Central European business hours', 'Lower cost of volume bookkeeping so your local accountant focuses on advice and compliance', 'Accountants experienced with IFRS-style reporting and multi-currency ledgers'],
    fit: ['SMEs and scale-ups with growing transaction volumes', 'Digital agencies and e-commerce businesses', 'Accounting practices needing overflow capacity', 'Companies already hiring Nepali workers who want one partner'],
    overlap: 'Nepal is 4 hours 45 minutes ahead of Central European Time in winter and 3 hours 45 minutes ahead during summer time, so a Nepali team working from about 8:00 to 17:00 overlaps with the European morning.',
    compliance: ['Statutory accounts, VAT filings and tax returns normally require a locally qualified accountant. Our team prepares the groundwork and does not replace that role.', 'Nepal has no EU adequacy decision, so GDPR-compliant transfer safeguards, such as standard contractual clauses, and a data-processing agreement are needed. We agree these before any data is shared.'],
    faqs: [
      { q: 'Can your team prepare VAT returns?', a: 'We prepare VAT workpapers and schedules. Your locally qualified accountant reviews and files them, since filing rules differ by country.' },
      { q: 'How do you handle GDPR?', a: 'Through a written data-processing agreement, transfer safeguards for non-adequate countries, restricted access and confidentiality agreements. Your data-protection adviser should review the terms.' },
    ],
  },
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    title: 'Outsource Accounting and Payroll to Nepal for UK Practices and Businesses',
    headline: 'Offshore accountants in Nepal for UK practices, agencies and SMEs.',
    intro: 'UK practices and small businesses use offshore teams to absorb bookkeeping, payroll preparation and management reporting while their qualified accountants review and advise.',
    why: ['Morning overlap with UK working hours', 'English-language communication and familiarity with cloud accounting systems', 'Flexible capacity for year-end and self-assessment peaks'],
    fit: ['Accountancy practices with seasonal peaks', 'Agencies, hospitality and retail businesses', 'Charities needing monthly management packs'],
    overlap: 'Nepal is 5 hours 45 minutes ahead of UK time in winter and 4 hours 45 minutes ahead during British Summer Time, giving a good overlap with the UK morning.',
    compliance: ['Tax filings, VAT returns and statutory accounts remain with your qualified accountant; our team prepares and processes.', 'UK GDPR requires appropriate transfer safeguards for offshore processing; we agree written data-processing terms first.'],
    faqs: [
      { q: 'Can you run payroll for UK staff?', a: 'We prepare payroll runs and schedules in your payroll software for your approval and submission. Real-time reporting responsibilities stay with you or your agent.' },
      { q: 'Do you work white-label?', a: 'For practices, yes. Our team works inside your systems and under your processes, with your branding on client-facing work.' },
    ],
  },
];

export const findMarket = (slug: string) => markets.find((m) => m.slug === slug);

export const outFaqs = [
  { q: 'What is the difference between recruiting workers abroad and your accounting service?', a: 'Recruitment places Nepali workers with employers overseas. Accounting and payroll outsourcing keeps the accountants in Nepal and delivers their work to you remotely, so there are no visas or relocation.' },
  { q: 'Who employs the accountants?', a: 'Depending on the model, Best HR Solutions engages the team and manages their employment, equipment and payroll. Your agreement states exactly who is responsible for what. Your adviser should confirm the structure for your jurisdiction.' },
  { q: 'Can you replace our registered tax agent or local accountant?', a: 'No. Regulated work such as tax-return lodgement and statutory sign-off stays with your qualified local professional. We handle preparation and volume processing.' },
  { q: 'How is pricing set?', a: 'By team size, scope and systems, usually as a fixed monthly fee per accountant. We quote after scoping and do not publish rates that would not fit your work.' },
  { q: 'How do you protect our data?', a: 'Confidentiality agreements, access through your own logins, no local copies of client data, documented review steps and written data-processing terms.' },
  { q: 'Can we meet the team before committing?', a: 'Yes. You interview the shortlisted accountants and can start with a short paid pilot on a defined task.' },
];
