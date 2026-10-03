export interface HireCountry {
  slug: string;
  name: string;
  intro: string;
  compliance: string[];
  timeline: { step: string; duration: string }[];
  documents: string[];
  caseStudy: { title: string; summary: string };
}

const baseTimeline = (permit: string, total: string) => [
  { step: 'Requirement & demand letter', duration: '1 week' },
  { step: 'Sourcing, screening & interviews', duration: '2–3 weeks' },
  { step: permit, duration: '4–8 weeks' },
  { step: 'Nepal labour approval & orientation', duration: '1–2 weeks' },
  { step: `Deployment (total ${total})`, duration: 'Flight & arrival' },
];

const nepalDocs = ['Demand letter & power of attorney (attested)', 'Employment contract', 'Company registration certificate'];

export const hireCountries: HireCountry[] = [
  {
    slug: 'romania', name: 'Romania',
    intro: 'Hire reliable Nepali workers for construction, manufacturing, HoReCa and logistics in Romania.',
    compliance: ['Work permit (aviz de muncă) issued by IGI', 'Annual non-EU worker quota applies', 'Long-stay D/AM visa for employment', 'Single residence permit after arrival'],
    timeline: baseTimeline('IGI work permit & D/AM visa', '≈ 3–4 months'),
    documents: [...nepalDocs, 'ONRC company certificate', 'Proof of no tax debts (ANAF)', 'Job vacancy announcement to AJOFM'],
    caseStudy: { title: 'Construction crew — Bucharest', summary: 'Placement of masons, carpenters and steel fixers for a residential project.' },
  },
  {
    slug: 'croatia', name: 'Croatia',
    intro: 'Seasonal and long-term Nepali workforce for Croatia\'s tourism, construction and shipbuilding sectors.',
    compliance: ['Combined stay & work permit via MUP', 'Labour market test by HZZ (where required)', 'Employer must meet tax & contribution obligations'],
    timeline: baseTimeline('Stay & work permit (MUP)', '≈ 2–3 months'),
    documents: [...nepalDocs, 'Court register extract', 'HZZ labour market test result'],
    caseStudy: { title: 'Hotel staff — Dalmatian coast', summary: 'Housekeeping, kitchen and service staff for a seasonal resort.' },
  },
  {
    slug: 'cyprus', name: 'Cyprus',
    intro: 'Nepali caregivers, farm workers and hospitality staff for Cypriot employers.',
    compliance: ['Employment permit from Department of Labour', 'Civil Registry & Migration approval', 'Bank guarantee for domestic workers'],
    timeline: baseTimeline('Labour & migration approval', '≈ 2–3 months'),
    documents: [...nepalDocs, 'Department of Labour approval', 'Bank guarantee (where applicable)'],
    caseStudy: { title: 'Caregivers — Nicosia', summary: 'Trained caregivers placed with private households.' },
  },
  {
    slug: 'uae', name: 'UAE',
    intro: 'Fast, compliant deployment of Nepali workers to the United Arab Emirates.',
    compliance: ['MOHRE work permit & entry permit', 'Emirates ID and medical fitness', 'WPS-compliant salary payments'],
    timeline: baseTimeline('MOHRE work & entry permit', '≈ 4–6 weeks'),
    documents: [...nepalDocs, 'Trade licence', 'MOHRE establishment card'],
    caseStudy: { title: 'Facility management — Dubai', summary: 'Cleaners, security guards and technicians for a facility management firm.' },
  },
  {
    slug: 'qatar', name: 'Qatar',
    intro: 'Skilled and general workforce for Qatar\'s construction, hospitality and services sectors.',
    compliance: ['Work visa via Ministry of Labour', 'Qatar Visa Center medical & biometrics in Nepal', 'Residence permit (QID) on arrival'],
    timeline: baseTimeline('Work visa & QVC processing', '≈ 6–8 weeks'),
    documents: [...nepalDocs, 'Commercial registration', 'Establishment ID card'],
    caseStudy: { title: 'Hospitality team — Doha', summary: 'Waiters, cooks and room attendants for a hotel group.' },
  },
];

export const findHireCountry = (slug: string) => hireCountries.find((c) => c.slug === slug);
