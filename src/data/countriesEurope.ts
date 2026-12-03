import type { Country } from './countryTypes';

const EU_NOTE =
  'Most European countries have no government-to-government labour agreement with Nepal yet, so each employer demand letter is verified through the relevant Nepali mission and the Department of Foreign Employment (DoFE) before labour approval. Rules change often; we reconfirm before each batch.';

export const europeCountries: Country[] = [
  {
    slug: 'romania',
    name: 'Romania',
    short: 'Romania',
    region: 'europe',
    status: 'open',
    statusNote:
      'Nepal and Romania signed a bilateral labour agreement in October 2023. Romania sets an annual quota for non-EU workers and runs a digital portal for foreign-worker recruitment. Quotas and procedures change each year.',
    overview:
      'Romania is the most established European corridor for Nepali workers. Employers in construction, manufacturing, hospitality, transport and agriculture hire through the annual quota, and a bilateral agreement gives the process a clearer framework than most EU markets.',
    demand: ['construction', 'manufacturing', 'hospitality', 'logistics', 'agriculture'],
    roles: ['Masons & finishers', 'Steel fixers', 'Factory & assembly operators', 'Warehouse staff', 'Kitchen & hotel staff', 'Truck and delivery drivers', 'Farm and food-plant workers'],
    compliance: [
      'Work permit (aviz de munca) issued by the General Inspectorate for Immigration (IGI) within the annual non-EU quota',
      'Long-stay employment visa (D/AM) from the Romanian embassy, then a residence permit on arrival',
      'Employer must meet tax and social-contribution obligations and register vacancies as required',
      'Contract must be consistent with Romanian labour law and the permit application',
    ],
    permitStep: 'IGI work permit & D/AM visa',
    timeline: 'Roughly 3–5 months end to end (indicative).',
    notes: [
      'Apply early in the quota year; unused quota rarely helps a late applicant.',
      'Romania joined the Schengen area fully in 2025, which makes retention and onward-movement questions common. Clear contracts and fair pay reduce early exits.',
    ],
    faqs: [
      { q: 'How does the annual quota work for my company?', a: 'The government sets a national cap for non-EU workers. We help you prepare the permit file so you apply as early as the rules allow.' },
      { q: 'Can you supply skilled trades as well as general labour?', a: 'Yes. We run trade tests for masons, steel fixers, welders and machine operators, and share results with you before you approve candidates.' },
    ],
  },
  {
    slug: 'croatia',
    name: 'Croatia',
    short: 'Croatia',
    region: 'europe',
    status: 'open',
    statusNote: EU_NOTE,
    overview:
      'Croatia combines year-round construction and shipbuilding demand with a large seasonal tourism sector on the Adriatic coast. It has become one of the leading European destinations for Nepali workers in recent years.',
    demand: ['construction', 'hospitality', 'logistics', 'manufacturing'],
    roles: ['Hotel housekeepers & room attendants', 'Cooks & kitchen helpers', 'Waiters', 'Carpenters & masons', 'Shipyard welders and fitters', 'Delivery drivers', 'Cleaners'],
    compliance: [
      'Combined residence-and-work permit issued through the police administration, usually with a labour-market assessment',
      'Employer must be registered and compliant on tax and contributions',
      'Seasonal permits have defined durations; long-term roles follow the standard permit route',
    ],
    permitStep: 'Residence & work permit and visa',
    timeline: 'Roughly 2–4 months end to end (indicative).',
    notes: [
      'Hotels should place demand well before the season, ideally in autumn or winter for the following summer.',
      'Provide accommodation details; coastal housing costs make this a key factor in worker acceptance.',
    ],
    faqs: [
      { q: 'Can I hire seasonally for a single summer?', a: 'Yes, within the seasonal-permit rules. Place your demand months ahead, because permits and visas must be complete before the season starts.' },
      { q: 'Do workers need English or Croatian?', a: 'Basic English is enough for most hotel roles. Guest-facing roles get a spoken-English screen; trades are tested on practical skills.' },
    ],
  },
  {
    slug: 'poland',
    name: 'Poland',
    short: 'Poland',
    region: 'europe',
    status: 'conditional',
    statusNote:
      'Poland reworked its rules for hiring foreign workers in 2025, with greater use of digital procedures and tighter oversight. We confirm the current procedure with your voivodeship office and DoFE before accepting a demand. ' + EU_NOTE,
    overview:
      'Poland is the EU’s largest manufacturing and logistics hub in the east, with heavy demand for warehouse, production and construction labour. Competition from Ukrainian and other workers means employers value reliable, trained candidates and clear contracts.',
    demand: ['manufacturing', 'logistics', 'construction', 'agriculture'],
    roles: ['Warehouse pickers & packers', 'Forklift operators', 'Production-line operators', 'Welders & fabricators', 'Construction labourers', 'Food-processing operatives', 'Truck drivers'],
    compliance: [
      'Employer obtains a work permit or alternative authorisation under the Polish foreigners-employment framework',
      'National visa and residence procedures apply to non-EU workers',
      'Agency-employment and posting rules must be followed where workers are supplied through a staffing company',
    ],
    permitStep: 'Polish work permit & national visa',
    timeline: 'Roughly 3–5 months (indicative).',
    notes: [
      'Staffing agencies and direct employers face different rules; tell us which you are at the start.',
      'Document wage level, working time and accommodation carefully; Polish labour inspectors check them.',
    ],
    faqs: [
      { q: 'Can a staffing agency use your workers at client sites?', a: 'Often yes, but agency-employment rules apply. We ask for your agency licence and client details before preparing the file.' },
      { q: 'Do forklift operators need a Polish licence?', a: 'Operators need a valid forklift qualification for use in Poland. We verify certificates and advise on any local recognition needed.' },
    ],
  },
  {
    slug: 'cyprus',
    name: 'Cyprus',
    short: 'Cyprus',
    region: 'europe',
    status: 'open',
    statusNote: EU_NOTE,
    overview:
      'Cyprus has long-standing demand for Nepali workers in agriculture, hospitality, construction and care. Roles are often regulated by sector lists, so alignment with the Department of Labour’s categories is key.',
    demand: ['agriculture', 'hospitality', 'construction', 'healthcare'],
    roles: ['Farm and greenhouse workers', 'Hotel staff', 'Restaurant helpers', 'Construction labourers', 'Caregivers for private and institutional care', 'Cleaners'],
    compliance: [
      'Employment approval from the Department of Labour and migration approval from the Civil Registry and Migration Department',
      'Sector and nationality conditions apply to different job categories',
      'Employer-side guarantees may be required for certain roles',
    ],
    permitStep: 'Labour & migration approval',
    timeline: 'Roughly 3–5 months (indicative).',
    notes: [
      'Farm employers should stagger arrivals around harvest peaks.',
      'Care roles require patient-handling competence and language screening; plan more time for them.',
    ],
    faqs: [
      { q: 'Do you supply caregivers for care homes?', a: 'Yes, from certified caregivers and nursing assistants. We verify certificates and conduct scenario-based interviews.' },
      { q: 'Are seasonal workers allowed?', a: 'Seasonal categories exist for agriculture and tourism, subject to the Department of Labour’s rules for each year.' },
    ],
  },
  {
    slug: 'malta',
    name: 'Malta',
    short: 'Malta',
    region: 'europe',
    status: 'open',
    statusNote: EU_NOTE,
    overview:
      'Malta’s hospitality, care, construction and services sectors hire third-country nationals through a single-permit system, and recruitment from Nepal is frequently done through institutional (employer-to-agency) arrangements.',
    demand: ['hospitality', 'healthcare', 'construction', 'facility'],
    roles: ['Hotel & restaurant staff', 'Care assistants', 'Construction labourers', 'Cleaners', 'Delivery riders and drivers', 'Retail and kitchen assistants'],
    compliance: [
      'Single Permit (work and residence) processed through Identity Malta with employer endorsement',
      'Vacancy and employer records must satisfy the authorities’ checks',
      'Accommodation costs are high; employers should state housing support clearly in offers',
    ],
    permitStep: 'Single Permit & entry visa',
    timeline: 'Roughly 3–5 months (indicative).',
    notes: [
      'Malta’s high rents drive retention issues; accommodation support is a major differentiator.',
      'Keep contract wages consistent with the filed single-permit application.',
    ],
    faqs: [
      { q: 'What is the Single Permit?', a: 'It combines work and residence authorisation. The employer applies, and the worker finalises residence formalities after arrival.' },
      { q: 'Can you supply riders and delivery drivers?', a: 'Yes, subject to licence and conduct checks, and we explain local licensing steps during orientation.' },
    ],
  },
  {
    slug: 'bulgaria',
    name: 'Bulgaria',
    short: 'Bulgaria',
    region: 'europe',
    status: 'open',
    statusNote: EU_NOTE,
    overview:
      'Bulgaria offers steady demand in manufacturing, hospitality, construction and agriculture at lower wage levels than Western Europe, and a lower cost of living for workers. It is a growing corridor for Nepali workers.',
    demand: ['manufacturing', 'hospitality', 'construction', 'agriculture'],
    roles: ['Factory operators', 'Assembly workers', 'Hotel and resort staff (Black Sea season)', 'Construction workers', 'Packhouse and agricultural workers', 'Warehouse staff'],
    compliance: [
      'Work authorisation through the Bulgarian Employment Agency with a labour-market test for most roles',
      'Long-stay visa (type D) and a residence permit linked to the employment',
      'Employer must meet registration, tax and insurance obligations',
    ],
    permitStep: 'Employment Agency authorisation & D visa',
    timeline: 'Roughly 3–5 months (indicative).',
    notes: [
      'Resort employers should align hiring with the Black Sea season calendar.',
      'Wage level and housing quality strongly affect retention in smaller towns.',
    ],
    faqs: [
      { q: 'Is a labour-market test required?', a: 'For most roles, yes. We prepare your vacancy records so the test is documented properly and does not delay the permit.' },
      { q: 'Is the Black Sea season workable for Nepali staff?', a: 'Yes, for properly prepared hotels. Orientation covers climate, shifts and local living costs.' },
    ],
  },
  {
    slug: 'portugal',
    name: 'Portugal',
    short: 'Portugal',
    region: 'europe',
    status: 'conditional',
    statusNote:
      'Portugal ended its “expression of interest” residence route for workers in 2024, so lawful hiring now goes through work visas with a job offer. Rules and processing capacity change often, so we assess each demand individually. ' + EU_NOTE,
    overview:
      'Portugal has strong demand in agriculture, hospitality, construction and food processing. Because the lawful route now centres on work visas, employers who prepare thorough files and fair contracts do best.',
    demand: ['agriculture', 'hospitality', 'construction', 'manufacturing'],
    roles: ['Fruit and vegetable harvest crews', 'Greenhouse workers', 'Hotel and restaurant staff', 'Construction labourers', 'Food-plant operatives', 'Cleaners'],
    compliance: [
      'Employer job offer supporting a work visa at a Portuguese consulate',
      'Registration with the national immigration agency (AIMA) after arrival',
      'Employment contract and social-security registration must be in place',
    ],
    permitStep: 'Work visa at the Portuguese consulate',
    timeline: 'Roughly 3–6 months, depending on consular capacity (indicative).',
    notes: [
      'Consular appointment capacity is a bottleneck, so build buffer time into your start date.',
      'Seasonal farm employers should plan the visa process a full season ahead.',
    ],
    faqs: [
      { q: 'Can workers arrive first and regularise later?', a: 'No. We only mobilise workers through the lawful visa route with a signed job offer.' },
      { q: 'How early should farm employers apply?', a: 'Ideally six months before harvest, to allow for consular scheduling and visa processing.' },
    ],
  },
  {
    slug: 'serbia',
    name: 'Serbia',
    short: 'Serbia',
    region: 'europe',
    status: 'open',
    statusNote: EU_NOTE + ' Serbia is not an EU member, so Schengen mobility does not apply.',
    overview:
      'Serbia has become a visible destination for Nepali workers as manufacturing, construction and logistics investment grows. Its single-permit system is relatively streamlined for employers who prepare their files properly.',
    demand: ['manufacturing', 'construction', 'logistics', 'hospitality'],
    roles: ['Factory and assembly operators', 'Construction workers and carpenters', 'Warehouse staff', 'Drivers', 'Kitchen and hotel staff'],
    compliance: [
      'Single permit for residence and work, applied for with the National Employment Service and the Ministry of Interior',
      'Employer must show the position and wage terms in the filed application',
      'Visa D (long-stay) is obtained before travel',
    ],
    permitStep: 'Serbian single permit & visa D',
    timeline: 'Roughly 2–4 months (indicative).',
    notes: [
      'Workers should understand that Serbia is outside the EU; this should be explained clearly at orientation to avoid mismatched expectations.',
      'Foreign-investor factories should confirm accommodation near the plant before demand.',
    ],
    faqs: [
      { q: 'Does a Serbian permit allow work elsewhere in Europe?', a: 'No. Serbia is outside the EU, and the permit applies to the named employer and role in Serbia only.' },
      { q: 'Is it suitable for large factory batches?', a: 'Yes, for employers with clear accommodation and shift plans; we recommend phased batches.' },
    ],
  },
  {
    slug: 'greece',
    name: 'Greece',
    short: 'Greece',
    region: 'europe',
    status: 'conditional',
    statusNote:
      'Greece’s migration framework and its employer-invitation procedures have been revised several times in recent years. We confirm the current route for your sector with the competent Greek authority before accepting a demand. ' + EU_NOTE,
    overview:
      'Greece needs seasonal and year-round labour in agriculture, tourism, food processing and construction. Employers that plan the invitation and visa process well ahead of the season can access a reliable pool of trained Nepali workers.',
    demand: ['agriculture', 'hospitality', 'construction', 'manufacturing'],
    roles: ['Orchard, greenhouse and field workers', 'Hotel housekeepers', 'Kitchen helpers', 'Construction labourers', 'Food-processing staff', 'Fishing-industry support staff'],
    compliance: [
      'Employer invitation and authorisation under the Greek migration code for the relevant job category',
      'National visa from a Greek consulate and a residence permit after arrival',
      'Seasonal categories have specific duration and sector rules',
    ],
    permitStep: 'Employer invitation & Greek national visa',
    timeline: 'Roughly 4–6 months, often longer for seasonal peaks (indicative).',
    notes: [
      'Tourism employers should place demand at least six months before the season starts.',
      'Be clear about whether the role is seasonal or year-round; it changes the permit route.',
    ],
    faqs: [
      { q: 'How early should a hotel start for next summer?', a: 'At least six months ahead, because invitation, visa and travel must all be complete before opening.' },
      { q: 'Do you recruit agricultural crews?', a: 'Yes, for greenhouses, orchards and packhouses, with fitness and task-readiness checks before selection.' },
    ],
  },
  {
    slug: 'germany',
    name: 'Germany',
    short: 'Germany',
    region: 'europe',
    status: 'conditional',
    statusNote:
      'Nepal and Germany signed a skilled-worker labour agreement in October 2023. German immigration law centres on recognised qualifications and, for many roles, German language skills, so Germany suits skilled and certified workers, not general labour.',
    overview:
      'Germany’s labour shortages in care, skilled trades, hospitality and transport make it the highest-value, but most demanding, European corridor. Success depends on recognised qualifications, language readiness and a well-prepared employer file.',
    demand: ['healthcare', 'construction', 'hospitality', 'logistics'],
    roles: ['Nursing and care professionals (recognition required)', 'Skilled electricians and plumbers', 'Chefs and cooks with certificates', 'Truck drivers (licence conversion)', 'Mechatronics and technical staff'],
    compliance: [
      'Qualification recognition and, where required, a skilled-worker visa under the Skilled Immigration Act',
      'German language certificates (commonly A2 to B2 depending on the role)',
      'Federal Employment Agency approval may be required alongside the visa',
      'Professions with state licensing, such as nursing, need formal recognition before practising',
    ],
    permitStep: 'Qualification recognition & skilled-worker visa',
    timeline: 'Roughly 6–12 months because of recognition and language training (indicative).',
    notes: [
      'Start language training in Nepal as early as possible; it is the most common critical-path item.',
      'Drivers must convert or retake their licences in Germany; plan for it.',
    ],
    faqs: [
      { q: 'Can you supply general labourers for Germany?', a: 'Not realistically. German rules favour recognised qualifications, so we focus on certified skilled and care workers.' },
      { q: 'How long does language preparation take?', a: 'Often several months to reach the level your role requires, so we recommend starting training before the permit file is lodged.' },
    ],
  },
];
