import type { Post } from './blogTypes';
import { s } from './blogTypes';
import { gulfPosts } from './blogGulf';
import { europePosts } from './blogEurope';
import { accountingPosts } from './blogAccounting';
import { hiringPosts } from './blogHiring';
import { takeawaysBySlug } from './blogTakeaways';

export type { Post, PostCategory } from './blogTypes';
export { readingMinutes } from './blogTypes';

const guidePosts: Post[] = [
  {
    slug: 'how-to-prepare-a-demand-letter-nepal-recruitment',
    title: 'How to Prepare a Demand Letter for Nepali Recruitment',
    excerpt: 'The demand letter and power of attorney are the foundation of any Nepal-side approval. What to include and what to avoid.',
    date: '2026-12-02',
    category: 'Employer Guides',
    countries: [],
    sections: [
      s('What the demand letter does',
        'The demand letter is the employer’s formal request for workers. It tells Nepal’s authorities the roles, number of workers, wages, benefits and employer details, and it is checked against your registration and, for many destinations, verified through the Nepali mission in the destination country.',
        'A weak or inconsistent letter is the most common reason a Nepal-side approval stalls.'),
      s('What to include',
        'State the company’s legal name, registration number, address and authorised signatory; the job titles and number of workers for each; the wage, working hours, overtime rules, accommodation, food, transport, medical cover, leave and contract length; and who bears which costs. Attach the registration documents your recruiter requests.',
        'A power of attorney authorises your recruiter to act for you in Nepal. Ask for the precise format before you sign.'),
      s('Common mistakes',
        'Job titles that differ between letter, contract and permit; wages given as ranges where the authority expects a fixed figure; and missing attestation. Each triggers questions that cost weeks.',
        'Have your recruiter review the draft before you have it signed and attested.'),
    ],
  },
  {
    slug: 'trade-testing-and-skill-verification-explained',
    title: 'Trade Testing and Skill Verification: What Employers Should Expect',
    excerpt: 'A CV is a claim; a trade test is evidence. How practical testing protects your project.',
    date: '2026-11-27',
    category: 'Employer Guides',
    countries: [],
    sections: [
      s('Why test at all',
        'Many CVs in overseas recruitment overstate experience, and a worker who cannot do the job costs you wages, training time and project delay. Practical testing before selection closes that gap.',
        'It also protects honest candidates, because proven skill earns the placement.'),
      s('How a good test works',
        'A test should replicate the real task: laying blocks to a line, wiring a circuit board, running a specific machine, cooking from a station list, or reversing a truck through a course. Observers score against criteria you agree in advance.',
        'For hospitality and care roles add a scenario interview and a spoken-language screen.'),
      s('Using the results',
        'Share scores, notes and, where possible, video with your hiring team. You should see who passed, who narrowly missed and why. If you want a stricter threshold than usual, say so before testing begins.',
        'Documents still matter: licences, certificates and references are verified alongside the test.'),
    ],
  },
  {
    slug: 'retention-best-practices-for-nepali-workers',
    title: 'Retention Best Practices for Nepali Workers Overseas',
    excerpt: 'Most early exits are preventable. Five practical habits that keep overseas teams stable.',
    date: '2026-11-20',
    category: 'Employer Guides',
    countries: [],
    sections: [
      s('Start with truthful expectations',
        'The biggest retention risk is the gap between what a worker expected and what they find. Honest orientation on pay, hours, housing, climate and contract terms removes most of it.',
        'Never oversell to win a placement; it shows up as a resignation within months.'),
      s('Pay and housing',
        'Pay on the agreed date, every month, exactly as contracted. Provide housing that is clean, safe and not overcrowded, or give honest cost estimates where workers rent privately. These two items outweigh almost everything else.',
        'Where overtime applies, document how it is calculated and paid.'),
      s('Supervision and follow-up',
        'A respectful, communicative supervisor matters enormously; consider a bilingual team lead. Check in after the first week, the first month and the third month, and act on what you hear.',
        'Recognise good work, offer a path to a better role, and treat complaints as information rather than disloyalty.'),
    ],
  },
  {
    slug: 'free-visa-free-ticket-policy-employer-costs',
    title: 'Free Visa, Free Ticket: Who Pays What When You Hire From Nepal',
    excerpt: 'Nepal’s policy shifts visa and air-ticket costs to the employer for Gulf destinations. A plain-language explanation.',
    date: '2026-11-13',
    category: 'Employer Guides',
    countries: ['uae', 'saudi-arabia', 'qatar', 'kuwait', 'oman', 'bahrain'],
    sections: [
      s('The policy in one paragraph',
        'Introduced in 2015, Nepal’s free-visa, free-ticket policy places the cost of visas and air tickets on the employer for workers going to the Gulf countries and Malaysia, rather than on the worker. The aim is to stop workers paying large recruitment costs that can lead to debt.',
        'Employers recruiting for those destinations should budget for these costs as a normal hiring expense.'),
      s('Other destinations',
        'For other countries, the allocation of costs and the fees an agency may lawfully charge follow the Foreign Employment Act and the Department of Foreign Employment’s rules. These can differ by corridor and can change.',
        'Insist that your recruiter states in writing exactly which costs the employer and which the worker bears before you commit.'),
      s('Why transparency pays',
        'Hidden or inflated worker-borne costs create debt, resentment and absconding. They also expose you to legal and reputational risk. Ethical recruiters keep costs visible, and employers who ask for that get a more stable workforce.',
        'If a recruiter will not itemise costs, treat that as a warning sign.'),
    ],
  },
  {
    slug: 'ten-year-hiring-trends-gulf-and-europe-nepali-workers',
    title: 'Ten Years of Nepali Hiring: How Gulf and European Demand Have Shifted',
    excerpt: 'From Gulf dominance to a diversified map: what the last decade tells employers about the next.',
    date: '2026-11-06',
    category: 'Employer Guides',
    countries: ['romania', 'croatia', 'cyprus', 'malta', 'uae', 'saudi-arabia'],
    sections: [
      s('The Gulf as the anchor',
        'For most of the last decade, the large majority of Nepali workers went to the Gulf and Malaysia, and the Gulf remains the biggest market. Its demand is steady, its processing relatively quick, and its employers are accustomed to Nepali labour.',
        'The March 2026 suspension was a reminder that this concentration carries risk.'),
      s('The European rise',
        'Government figures reported by the Nepal Economic Forum show labour approvals for Europe rising from about 4,600 in 2016/17 to over 77,000 in 2024/25, a roughly sixteenfold increase, with Romania, Croatia, Cyprus, Malta and Poland making up about three quarters. Portugal, Serbia, Bulgaria and Greece have since grown as well.',
        'Nepal has agreements with Romania and Germany and has proposed pacts with 16 other European countries.'),
      s('What it implies',
        'Employers should expect continued diversification, more regulation of demand letters, and growing worker interest in long-term residence. Corridors with clear legal frameworks and honest contracts will outcompete informal ones.',
        'Building a relationship with a licensed recruiter that can serve more than one corridor gives you resilience.'),
    ],
  },
  {
    slug: 'pre-departure-orientation-why-it-matters',
    title: 'Pre-Departure Orientation: Why It Matters for Employers',
    excerpt: 'A day of briefing in Kathmandu prevents months of friction overseas.',
    date: '2026-10-30',
    category: 'Employer Guides',
    countries: [],
    sections: [
      s('What it covers',
        'Good orientation explains the contract line by line, the worker’s rights and duties, how pay and overtime work, local laws and customs, workplace safety, how to raise a complaint and who to contact in an emergency.',
        'It also covers practical matters such as banking, communication and healthcare.'),
      s('Why employers benefit',
        'Workers who understand their terms are less likely to dispute them, and workers who know the rules are less likely to break them. Orientation lowers early resignations and conduct issues, and it reduces the chance of disputes escalating.',
        'It is a small cost against the price of replacing a worker.'),
      s('How to get the most from it',
        'Give your recruiter accurate, specific information about the job, the site and the living arrangements, and ask for a summary of what was covered. A short video message from the site manager makes a surprising difference.',
        'Orientation is only as honest as the information you provide.'),
    ],
  },
];

export const blogPosts: Post[] = [...gulfPosts, ...europePosts, ...guidePosts, ...hiringPosts, ...accountingPosts]
  .map((p) => ({ ...p, takeaways: p.takeaways ?? takeawaysBySlug[p.slug] }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const findPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
