import type { Country } from './countryTypes';

const GULF_NOTE =
  'Nepal suspended labour permits for 12 West Asian countries on 1 March 2026 and reopened them on 20 April 2026. Status can change at short notice, so we reconfirm with the Department of Foreign Employment (DoFE) before every mobilisation.';

export const gulfCountries: Country[] = [
  {
    slug: 'uae',
    name: 'United Arab Emirates (UAE)',
    short: 'UAE',
    region: 'gulf',
    status: 'open',
    statusNote: GULF_NOTE,
    overview:
      'The UAE is the largest Gulf destination for Nepali workers. Mainland and free-zone employers hire at scale for construction, facility services, hospitality, retail and logistics, and expect workers who can start with minimal supervision.',
    demand: ['construction', 'facility', 'hospitality', 'logistics'],
    roles: ['Masons & steel fixers', 'MEP electricians and plumbers', 'HVAC technicians', 'Security guards', 'Cleaners & housekeepers', 'Waiters & baristas', 'Light-vehicle drivers', 'Warehouse operatives'],
    compliance: [
      'Job offer and contract registered with the Ministry of Human Resources and Emiratisation (MOHRE) before entry',
      'Wages paid through the Wage Protection System (WPS)',
      'Medical fitness, Emirates ID and mandatory health insurance on arrival',
      'Security roles need approval from the relevant emirate licensing authority',
    ],
    permitStep: 'MOHRE work permit & entry visa',
    timeline: 'Roughly 6–10 weeks from approved demand to arrival (indicative).',
    notes: [
      'Under Nepal’s free-visa, free-ticket policy the employer bears visa and air-ticket costs for Gulf destinations.',
      'Specify accommodation, transport and overtime terms in the offer; unclear terms are the most common source of early resignations.',
    ],
    faqs: [
      { q: 'Can you supply guards and cleaners for a facility-management contract?', a: 'Yes. We screen for conduct and references, and for security roles we align candidates with the licensing requirements of the emirate where they will work.' },
      { q: 'Do you recruit for free-zone companies as well as mainland?', a: 'Yes. The permit route differs by free zone, so we ask for your establishment type at the demand stage and prepare the file accordingly.' },
    ],
  },
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    short: 'Saudi Arabia',
    region: 'gulf',
    status: 'open',
    statusNote: GULF_NOTE,
    overview:
      'Giga-projects, a growing hospitality sector and large logistics networks keep Saudi Arabia among the biggest markets for Nepali labour. Employers must balance workforce needs with national-employment (Nitaqat) quotas.',
    demand: ['construction', 'facility', 'logistics', 'hospitality', 'manufacturing'],
    roles: ['Steel fixers & carpenters', 'Pipefitters & welders', 'Electricians', 'Heavy-vehicle drivers', 'Forklift operators', 'Security staff', 'Cooks & kitchen helpers', 'Factory operators'],
    compliance: [
      'Visas issued against employer quota through the Saudi Ministry of Human Resources platforms (Qiwa / Musaned for households)',
      'Contract authenticated electronically and aligned with the Saudi labour law',
      'Wages through the Mudad / WPS system; residence permit (Iqama) arranged by the employer',
      'Nitaqat (Saudisation) category affects how many foreign workers an establishment can add',
    ],
    permitStep: 'Visa issuance, contract authentication & visa stamping',
    timeline: 'Roughly 6–10 weeks, longer where visa quota must first be raised (indicative).',
    notes: [
      'Check your Nitaqat band and available visa quota before sending a large demand; it saves weeks.',
      'Heavy-driver roles require a licence conversion or local test after arrival; build that into your start date.',
    ],
    faqs: [
      { q: 'Does my Nitaqat status affect how many Nepali workers I can hire?', a: 'Yes. Your establishment’s category determines available visas. Share your Qiwa details at the scoping stage and we will plan the batches around your quota.' },
      { q: 'Can you hire for large project sites with camp accommodation?', a: 'Yes. State camp, transport and food arrangements in the contract; we present these to candidates during orientation so expectations match.' },
    ],
  },
  {
    slug: 'qatar',
    name: 'Qatar',
    short: 'Qatar',
    region: 'gulf',
    status: 'open',
    statusNote: GULF_NOTE,
    overview:
      'Qatar’s hospitality, facility, construction and energy-support sectors hire Nepali workers regularly, and the country’s regulated visa process, including pre-departure processing in Kathmandu, rewards well-prepared files.',
    demand: ['hospitality', 'construction', 'facility', 'logistics'],
    roles: ['Hotel housekeeping & F&B staff', 'Cooks', 'Electricians & plumbers', 'Skilled site labour', 'Security officers', 'Cleaning & landscaping crews', 'Drivers'],
    compliance: [
      'Work visa through the Ministry of Labour with employer-side establishment records in order',
      'Medical and biometrics handled through the Qatar Visa Centre in Nepal before travel',
      'Qatar’s non-discriminatory minimum wage applies; contracts must be registered and wages paid via WPS',
      'Residence permit (QID) completed after arrival',
    ],
    permitStep: 'Work visa & Qatar Visa Centre processing',
    timeline: 'Roughly 6–10 weeks (indicative).',
    notes: [
      'Workers can change jobs under current Qatari law, so retention depends on housing, wage punctuality and supervision quality.',
      'Provide the correct establishment ID and authorised signatory details early; mismatches delay attestation.',
    ],
    faqs: [
      { q: 'Can workers change employers in Qatar?', a: 'Under reforms since 2020 workers can change jobs in line with the law, so we advise employers to focus on fair terms and on-time pay to keep teams stable.' },
      { q: 'Do candidates complete medicals in Nepal?', a: 'Yes. Medical and biometric steps are completed through the designated centre before flights, and we schedule them around your start date.' },
    ],
  },
  {
    slug: 'kuwait',
    name: 'Kuwait',
    short: 'Kuwait',
    region: 'gulf',
    status: 'open',
    statusNote: GULF_NOTE,
    overview:
      'Kuwait hires Nepali workers for facility services, construction, retail, hospitality and oil-and-gas support contractors. Public-sector contractors in particular need documentation to be exact and consistently formatted.',
    demand: ['facility', 'construction', 'hospitality', 'logistics'],
    roles: ['Security guards', 'Cleaners & janitors', 'Technicians & helpers', 'Cooks & waiters', 'Drivers', 'Warehouse staff', 'Store attendants'],
    compliance: [
      'Work permits issued through the Public Authority for Manpower (PAM) against approved company quotas',
      'Employer completes civil-ID and residency steps on arrival',
      'Contract terms must be consistent with Kuwait’s private-sector labour law',
      'Household and domestic roles follow separate rules and are outside our corporate scope',
    ],
    permitStep: 'PAM work permit & visa',
    timeline: 'Roughly 8–12 weeks, depending on quota approvals (indicative).',
    notes: [
      'Government-contract employers should confirm any nationality or sector restrictions on their permit before demand.',
      'Kuwait and Bahrain were among the countries where re-approvals reopened first in April 2026, but conditions can shift; we verify per batch.',
    ],
    faqs: [
      { q: 'Do you place domestic workers in Kuwait?', a: 'No. Our service is for companies and contractors. Household placement follows different rules and is not part of our corporate offering.' },
      { q: 'How long does permit approval take?', a: 'It depends on your quota status. We give an indicative timeline after reviewing your establishment file at the scoping stage.' },
    ],
  },
  {
    slug: 'oman',
    name: 'Oman',
    short: 'Oman',
    region: 'gulf',
    status: 'open',
    statusNote: GULF_NOTE,
    overview:
      'Oman’s tourism, construction, logistics and industrial-zone employers (Sohar, Duqm, Salalah) hire Nepali workers within a framework that prioritises Omani employment, so demand tends to concentrate in roles locals are less likely to fill.',
    demand: ['hospitality', 'construction', 'logistics', 'manufacturing'],
    roles: ['Hotel & resort staff', 'Cooks & bakers', 'Electricians & plumbers', 'Welders & fabricators', 'Port & warehouse operatives', 'Drivers', 'Cleaners'],
    compliance: [
      'Work-visa approval from the Ministry of Labour, subject to Omanisation requirements for the sector',
      'Certain professions are restricted to Omani nationals; confirm yours is open to expatriates',
      'Labour card, residency and medical steps completed by the employer after arrival',
    ],
    permitStep: 'Ministry of Labour visa approval',
    timeline: 'Roughly 6–10 weeks (indicative).',
    notes: [
      'Ask your PRO to check the profession is not on the closed list before we shortlist; it is the most common cause of rejected files.',
      'Industrial-zone employers should state shift patterns and transport clearly in the contract.',
    ],
    faqs: [
      { q: 'Are all trades open to foreign workers in Oman?', a: 'No. Some professions are reserved for Omani nationals, so we check the profession list first and advise alternatives if a role is closed.' },
      { q: 'Can you support seasonal tourism hiring in Salalah?', a: 'Yes, with enough lead time to align approvals with the season; plan at least three months ahead.' },
    ],
  },
  {
    slug: 'bahrain',
    name: 'Bahrain',
    short: 'Bahrain',
    region: 'gulf',
    status: 'open',
    statusNote: GULF_NOTE,
    overview:
      'Bahrain’s compact, services-led economy hires Nepali workers in hospitality, retail, facility services, construction and light manufacturing. Employers register workers through the Labour Market Regulatory Authority (LMRA).',
    demand: ['hospitality', 'facility', 'construction', 'manufacturing'],
    roles: ['Hotel & restaurant staff', 'Retail assistants', 'Security guards', 'Cleaners', 'Technicians', 'Fabrication workers', 'Drivers'],
    compliance: [
      'Work visas and permits processed via the LMRA against the employer’s approved vacancies',
      'Wages and contract details must match the filed work-permit application',
      'Residence permit and medical clearance completed after arrival',
    ],
    permitStep: 'LMRA work visa',
    timeline: 'Roughly 6–10 weeks (indicative).',
    notes: [
      'Because the market is small, we recommend smaller, well-matched batches rather than bulk submissions.',
      'Keep job titles consistent between the vacancy, contract and permit application.',
    ],
    faqs: [
      { q: 'Is Bahrain suitable for small employers?', a: 'Yes. Many Bahraini employers hire in batches of 3–20 workers, which suits our screening and testing approach.' },
      { q: 'Do you handle flexible-permit workers?', a: 'No. We recruit for sponsored, contract-based employment with a named employer.' },
    ],
  },
  {
    slug: 'jordan',
    name: 'Jordan',
    short: 'Jordan',
    region: 'gulf',
    status: 'open',
    statusNote: GULF_NOTE,
    overview:
      'Jordan is a key corridor for garment and light-manufacturing employers, particularly in the qualified industrial zones, and recruitment there is commonly done through institutional (employer-to-agency) arrangements.',
    demand: ['manufacturing', 'hospitality', 'facility'],
    roles: ['Garment machinists', 'Sewing-line operators', 'Cutting & finishing staff', 'Quality-control assistants', 'Packers', 'Hotel housekeeping staff'],
    compliance: [
      'Work permits issued by the Jordanian Ministry of Labour for approved establishment quotas',
      'Sector rules limit which occupations may be filled by non-Jordanians; garment manufacturing is a major open category',
      'Employers typically provide dormitory accommodation; terms must be stated in the contract',
    ],
    permitStep: 'Ministry of Labour work permit',
    timeline: 'Roughly 8–12 weeks, especially for factory batches (indicative).',
    notes: [
      'Garment employers should plan trade tests on the specific machine types they run.',
      'Be explicit about overtime policy, dormitory standards and wage payment dates.',
    ],
    faqs: [
      { q: 'Can you supply experienced garment machinists?', a: 'Yes. We test on the machine types you specify and share test results with your production managers before you select.' },
      { q: 'Who arranges dormitory housing?', a: 'The employer provides it. We include housing standards in the contract and brief candidates before they depart.' },
    ],
  },
  {
    slug: 'iraq',
    name: 'Iraq',
    short: 'Iraq',
    region: 'gulf',
    status: 'restricted',
    statusNote:
      'Iraq has been a prohibited destination for Nepali workers since 2004. A December 2025 cabinet decision allows labour approval only for Nepalis who are already working in Iraq with residence cards; it does not open the country to newly recruited workers. We do not mobilise new workers to Iraq.',
    overview:
      'Iraq’s reconstruction and energy sectors generate strong demand, but Nepal’s government has not opened the country for new overseas recruitment. This page explains the regulatory position so employers can plan lawfully and consider compliant alternatives.',
    demand: ['construction', 'facility'],
    roles: ['No new-worker recruitment is possible at present', 'Advisory: alternative corridors for similar trades'],
    compliance: [
      'New labour approvals for Iraq are not issued by the Department of Foreign Employment',
      'Legalisation under the 2025 decision applies only to Nepalis already resident in Iraq',
      'Sending workers through unofficial routes exposes both workers and employers to serious legal and safety risk',
    ],
    permitStep: 'Not available: corridor restricted by Government of Nepal',
    timeline: 'Not applicable while the restriction remains.',
    notes: [
      'If you employ Nepalis already in Iraq, they can apply for labour approval on return to Nepal under the cabinet decision.',
      'Employers needing similar trades can ask us about open corridors such as Jordan, Oman or Qatar.',
    ],
    faqs: [
      { q: 'Can you recruit new Nepali workers for Iraq?', a: 'No. Nepal does not currently issue labour approvals for new workers to Iraq, and we will not mobilise workers outside the legal channel.' },
      { q: 'What if the restriction is lifted?', a: 'Register your interest through the form below. If the Government of Nepal formally opens the corridor, we will review demand letters on the legal basis then in force.' },
    ],
  },
  {
    slug: 'lebanon',
    name: 'Lebanon',
    short: 'Lebanon',
    region: 'gulf',
    status: 'conditional',
    statusNote:
      'Lebanon was among the countries covered by Nepal’s March 2026 suspension and April 2026 reopening. Security and economic conditions are volatile, so we assess each demand case by case and may decline or defer.',
    overview:
      'Lebanese hospitality, agriculture and services employers have historically hired South Asian workers, but the economic crisis and regional security situation make this a cautious corridor. We handle only well-documented corporate demand after a risk review.',
    demand: ['hospitality', 'facility', 'agriculture'],
    roles: ['Hotel & restaurant staff', 'Cleaners', 'Agricultural labour', 'Facility helpers'],
    compliance: [
      'Employer must hold valid work-permit approvals from Lebanon’s Ministry of Labour',
      'Nepal’s labour-approval status for Lebanon can change quickly with security conditions',
      'Wage payment reliability, currency terms and worker safety arrangements are reviewed before we accept a demand',
    ],
    permitStep: 'Lebanese Ministry of Labour permit & DoFE approval check',
    timeline: 'Case-dependent; we give a timeline only after the risk review.',
    notes: [
      'Expect questions on how wages are paid and in which currency; unclear answers will pause the demand.',
      'We prefer small pilot batches with a clear contingency and repatriation plan.',
    ],
    faqs: [
      { q: 'Is Lebanon an open corridor?', a: 'Nepal reopened labour approvals for Lebanon in April 2026, but we treat it as conditional and review each demand for safety and payment reliability first.' },
      { q: 'What do you need to start?', a: 'A valid permit approval, a signed offer with wage currency and payment method, and your accommodation and safety arrangements.' },
    ],
  },
  {
    slug: 'egypt',
    name: 'Egypt',
    short: 'Egypt',
    region: 'gulf',
    status: 'conditional',
    statusNote:
      'Egypt is a very small corridor for Nepali workers with no established mass-recruitment channel. We consider specific, well-documented requests only, and confirm eligibility with the Department of Foreign Employment first.',
    overview:
      'Egypt’s tourism, resort and manufacturing sectors occasionally seek specialised South Asian staff, such as spa therapists, chefs and technical operators. Volumes are small, so recruitment is selective and role-specific.',
    demand: ['hospitality', 'manufacturing'],
    roles: ['Spa & wellness therapists', 'Specialty chefs', 'Resort recreation staff', 'Technical machine operators'],
    compliance: [
      'Egyptian work authorisation must be secured by the employer for each foreign worker',
      'Egyptian law generally requires a proportion of local staff, so foreign hires need a clear skills justification',
      'DoFE eligibility for the specific role and employer is checked before any recruitment begins',
    ],
    permitStep: 'Egyptian work authorisation & DoFE eligibility check',
    timeline: 'Case-dependent; scoped after document review.',
    notes: [
      'This corridor suits specialist roles better than bulk labour.',
      'Provide a written skills justification for each foreign position with your demand.',
    ],
    faqs: [
      { q: 'Do you recruit bulk labour for Egypt?', a: 'No. The corridor is small and best suited to specialist roles. We will tell you early if bulk hiring is unrealistic.' },
      { q: 'Which roles have the best chance?', a: 'Specialised hospitality and wellness roles and machine operators with documented training, backed by a clear justification for the foreign hire.' },
    ],
  },
];
