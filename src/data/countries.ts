import { gulfCountries } from './countriesGulf';
import { europeCountries } from './countriesEurope';
import type { Country } from './countryTypes';

export type { Country, Region, CorridorStatus } from './countryTypes';
export { statusLabel } from './countryTypes';

export const countries: Country[] = [...gulfCountries, ...europeCountries];
export { gulfCountries, europeCountries };

export const findCountry = (slug: string) => countries.find((c) => c.slug === slug);

// Corridors we monitor but do not yet publish full country pages for.
export const emergingCorridors = [
  { name: 'Czechia', note: 'Manufacturing and automotive supply chains; permit routes are quota- and employer-dependent.' },
  { name: 'Hungary', note: 'Guest-worker rules tightened in recent years; we assess demand case by case.' },
  { name: 'Slovakia', note: 'Growing manufacturing demand; Nepal-side verification of demand letters is strict.' },
  { name: 'Austria', note: 'Seasonal tourism and skilled trades; high compliance bar.' },
  { name: 'Slovenia', note: 'Construction and logistics demand with an employer-led permit route.' },
];

export const employerFaqs = [
  {
    q: 'Are you a licensed recruitment agency?',
    a: 'Yes. Best HR Solutions Pvt. Ltd. operates under a Government of Nepal foreign-employment recruitment licence (No. 1190) and works within the Foreign Employment Act and Department of Foreign Employment (DoFE) procedures.',
  },
  {
    q: 'Which countries can you recruit for right now?',
    a: 'We publish 20 corridors across the Gulf / Middle East and Europe. Each page shows its current status. Some are active, some are handled case by case, and Iraq is restricted. We confirm corridor status with DoFE before accepting any demand.',
  },
  {
    q: 'What do you need from us to start?',
    a: 'The number of workers, job roles and wage range, the start date, and your company registration and authorised-signatory details. We then advise on the demand-letter format and destination permit requirements.',
  },
  {
    q: 'How do you verify skills?',
    a: 'Through document checks and practical trade tests by trade, followed by interviews with your team. You see test results before you select anyone.',
  },
  {
    q: 'Who pays recruitment and travel costs?',
    a: 'It depends on the destination and Nepal’s rules. For Gulf destinations, Nepal’s free-visa, free-ticket policy places visa and air-ticket costs on the employer. For other destinations we state in writing which costs the employer and which the worker bears, within the limits set by Nepali law, before anything is signed.',
  },
  {
    q: 'How long does mobilisation take?',
    a: 'It varies by country and permit processing, from roughly two months for some corridors to over six for Germany. Each country page gives an indicative timeline. These are estimates, not guarantees.',
  },
  {
    q: 'Do you guarantee that permits will be approved?',
    a: 'No. Permits are decided by government authorities. We prepare complete, accurate files and keep you informed, but we never promise an approval or a date we do not control.',
  },
  {
    q: 'What happens if a worker underperforms or leaves early?',
    a: 'Our contracts and orientation set expectations on both sides. Replacement terms are agreed in your service agreement before you commit, and we run post-arrival check-ins to help resolve issues early.',
  },
];
