export type SectorId =
  | 'construction'
  | 'hospitality'
  | 'logistics'
  | 'manufacturing'
  | 'healthcare'
  | 'facility'
  | 'agriculture';

export interface Sector {
  id: SectorId;
  name: string;
  summary: string;
  roles: string[];
  verification: string;
}

export const sectors: Sector[] = [
  {
    id: 'construction',
    name: 'Construction & MEP',
    summary: 'Site crews and MEP trades for building, civil and fit-out contractors.',
    roles: ['Masons', 'Steel fixers', 'Carpenters / shuttering', 'Electricians', 'Plumbers & pipefitters', 'HVAC technicians', 'Welders', 'Scaffolders', 'Painters', 'General helpers'],
    verification: 'Practical trade test on tools, drawing-reading check and site-safety briefing.',
  },
  {
    id: 'hospitality',
    name: 'Hospitality & HORECA',
    summary: 'Hotel, resort, restaurant and catering teams, from housekeeping to the kitchen line.',
    roles: ['Cooks & commis chefs', 'Kitchen stewards', 'Waiters & servers', 'Baristas', 'Housekeepers', 'Room attendants', 'Bakers', 'Front-of-house assistants'],
    verification: 'Skills demonstration, hygiene basics and a spoken-English screen for guest-facing roles.',
  },
  {
    id: 'logistics',
    name: 'Logistics & Heavy Driving',
    summary: 'Licensed drivers, forklift operators and warehouse teams for transport and distribution.',
    roles: ['Light vehicle drivers', 'Heavy truck & trailer drivers', 'Bus drivers', 'Forklift operators', 'Warehouse pickers & packers', 'Loaders'],
    verification: 'Licence and record check, road test and a safety-rules interview.',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Warehouse',
    summary: 'Production-line, machine and packaging staff for factories and fulfilment centres.',
    roles: ['Machine operators', 'Assembly workers', 'CNC / lathe operators', 'Packers', 'Quality-check assistants', 'Garment machinists', 'Food-plant operators'],
    verification: 'Hands-on operator trial, attention-to-detail test and shift-readiness check.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Caregiving',
    summary: 'Caregivers, healthcare assistants and nurses for care homes, clinics and households.',
    roles: ['Caregivers / elder-care assistants', 'Healthcare assistants', 'Nursing assistants', 'Registered nurses (licence-dependent)', 'Hospital support staff'],
    verification: 'Certificate and licence verification, scenario-based interview and language screening.',
  },
  {
    id: 'facility',
    name: 'Facility Management & Security',
    summary: 'Cleaning, technical and security staff for malls, towers, campuses and industrial sites.',
    roles: ['Security guards', 'Cleaners & janitors', 'Building technicians', 'Maintenance helpers', 'Pest-control operatives', 'Landscaping staff'],
    verification: 'Background and reference checks, role-specific assessment and conduct briefing.',
  },
  {
    id: 'agriculture',
    name: 'Agriculture & Food Processing',
    summary: 'Seasonal and year-round farm, greenhouse and food-processing labour.',
    roles: ['Farm workers', 'Greenhouse & orchard workers', 'Harvest crews', 'Packhouse staff', 'Meat & dairy plant operatives', 'Machine-assisted farm operators'],
    verification: 'Physical-fitness and task-readiness check, plus seasonality and housing briefing.',
  },
];

export const findSector = (id: string) => sectors.find((s) => s.id === id);

export const processSteps = [
  { title: 'Demand & scoping', detail: 'You share roles, headcount, wages and start date. We confirm the corridor is open and what the destination authority will require.' },
  { title: 'Sourcing & screening', detail: 'We shortlist from our candidate pool and verify identity, certificates, work history and basic fitness against your requirement.' },
  { title: 'Trade testing & interviews', detail: 'Practical tests per trade, then video or in-person interviews with your team. You select; we do not push candidates.' },
  { title: 'Documentation & attestation', detail: 'Demand letter, power of attorney, contract and the destination permit file are prepared and attested as required on both sides.' },
  { title: 'Nepal approvals & orientation', detail: 'Labour approval through the Department of Foreign Employment, medicals, insurance and a pre-departure orientation on contract and conduct.' },
  { title: 'Deployment & follow-up', detail: 'Travel coordination, airport reception handover and a structured check-in after arrival to help retention.' },
];

export const valueBlocks = [
  { title: 'Licensed recruitment compliance', text: 'We operate under a Nepal government recruitment licence and the Foreign Employment Act. We confirm each corridor is open with the Department of Foreign Employment before we accept a demand.' },
  { title: 'Trade testing & skill verification', text: 'Candidates are tested on the job, not just on paper, so the worker who arrives matches the CV you approved.' },
  { title: 'Ethical, transparent onboarding', text: 'Contract terms, who pays which cost, and wages are put in writing before commitment. No hidden fees, no substituted terms.' },
  { title: 'End-to-end documentation', text: 'Demand-letter formats, attestation, permits, medicals, insurance and flights are coordinated by one team with one point of contact.' },
  { title: 'Sector-specific talent pools', text: 'Pre-screened pools by trade: construction and MEP, hospitality, logistics, manufacturing, caregiving, facility services and agriculture.' },
];
