// One source of truth for page metadata. Used by the pages (via useSeo) and by the
// build-time pre-render plugin, so titles, descriptions and structured data never drift.
import { COMPANY } from './company';
import { countries, employerFaqs } from './countries';
import type { Country } from './countries';
import { blogPosts } from './blogPosts';
import type { Post } from './blogPosts';
import { markets, outFaqs } from './outsourcing';
import type { Market } from './outsourcing';

type Json = Record<string, unknown>;

export interface SeoEntry {
  path: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  jsonLd?: Json | Json[];
  links?: { href: string; label: string }[];
}

const organization: Json = {
  '@context': 'https://schema.org',
  '@type': 'EmploymentAgency',
  name: COMPANY.name,
  url: COMPANY.site,
  email: COMPANY.email,
  telephone: COMPANY.whatsapp,
  address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
};

const faqLd = (faqs: { q: string; a: string }[]): Json => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const organizationLd = organization;

export const staticSeo = {
  '/': {
    path: '/',
    title: 'Hire Vetted Nepali Workers for the Gulf and Europe',
    description: 'Licensed Nepali recruitment agency (DoFE Licence No. 1190). Trade-tested, documented and deployed workers for employers in the Gulf, the Middle East and Europe.',
    h1: 'Vetted Nepali workforce for the Gulf and Europe',
    summary: `${COMPANY.name} is a licensed recruitment company in Nepal. We source, trade-test, document and mobilise workers for employers across 20 Gulf, Middle East and European corridors.`,
    jsonLd: [organization, faqLd(employerFaqs)],
  },
  '/employers': {
    path: '/employers',
    title: 'For Employers: Hire Nepali Workers Through a Licensed Recruiter',
    description: 'How overseas employers, contractors and staffing agencies hire trade-tested Nepali workers: compliance, verification, documentation, sectors and process.',
    h1: 'A licensed, transparent route to skilled Nepali workers',
    summary: 'Sourcing, trade testing, documentation and mobilisation for construction, hospitality, logistics, manufacturing, healthcare, facility services and agriculture.',
    jsonLd: faqLd(employerFaqs),
  },
  '/countries': {
    path: '/countries',
    title: 'Hire Nepali Workers: 20 Country Corridors in the Gulf and Europe',
    description: 'Country-by-country guides for employers hiring Nepali workers: current corridor status, in-demand roles, permit steps and timelines for the Gulf, Middle East and Europe.',
    h1: 'Hire Nepali workers across 20 Gulf, Middle East and European markets',
    summary: 'Corridor status, in-demand roles, permit steps and timelines for every country we cover.',
  },
  '/blog': {
    path: '/blog',
    title: 'Employer Insights: Hiring Nepali Workers in the Gulf and Europe',
    description: 'Practical, country-specific guides for employers hiring Nepali workers: compliance, timelines, retention and regional hiring trends across the Gulf, Middle East and Europe.',
    h1: 'Hiring Nepali workers: country guides and employer playbooks',
    summary: 'Articles on compliance, timelines, retention and hiring trends for every corridor we serve.',
  },
  '/accounting-outsourcing': {
    path: '/accounting-outsourcing',
    title: 'Outsource Accounting and Payroll to Nepal: Remote Accountants for Firms and Colleges',
    description: 'Remote accountants in Nepal for Australian, New Zealand, UK and European firms, colleges and businesses. Bookkeeping, payables, payroll preparation and reporting in your own systems.',
    h1: 'Remote accountants in Nepal, working inside your systems',
    summary: 'Bookkeeping, accounts payable and receivable, payroll preparation and management reporting delivered by a Nepal-based team, with your registered professionals keeping control of advice and filings.',
    jsonLd: faqLd(outFaqs),
  },
  '/payroll-nepal': {
    path: '/payroll-nepal',
    title: 'Payroll Services in Nepal for Employers and Foreign-Owned Entities',
    description: 'Monthly payroll, payslips and statutory schedules for companies employing staff in Nepal, prepared for your approval and alongside your Nepali advisers.',
    h1: 'Accurate, on-time payroll for your team in Nepal',
    summary: 'Payroll processing for foreign-owned branches and subsidiaries, Nepali SMEs and remote-team employers, with approval at every step.',
  },
  '/about': {
    path: '/about',
    title: 'About Best HR Solutions Pvt. Ltd.',
    description: 'Best HR Solutions is a Kathmandu-based, government-licensed overseas recruitment company supplying trade-tested Nepali workers to employers in the Gulf, Middle East and Europe.',
    h1: 'A Nepal-based recruitment partner built on compliance and clarity',
    summary: `${COMPANY.name} is a licensed overseas recruitment and workforce-solutions company in ${COMPANY.city}.`,
    jsonLd: organization,
  },
  '/contact': {
    path: '/contact',
    title: 'Contact: Request Manpower or Book a Consultation',
    description: 'Send a manpower or demand inquiry to Best HR Solutions, a licensed Nepali recruitment company, or book a consultation call with our employer team.',
    h1: 'Request manpower or book a consultation',
    summary: `Email ${COMPANY.email} or message us on WhatsApp ${COMPANY.phoneDisplay}.`,
  },
} satisfies Record<string, SeoEntry>;

export const countrySeo = (c: Country): SeoEntry => ({
  path: `/countries/${c.slug}`,
  title: `Hire Nepali Workers for ${c.short}: Employer Guide`,
  description: `${c.overview.slice(0, 140).trim()}… Roles, permit steps, timeline and FAQs for hiring Nepali workers for ${c.short}.`,
  h1: `Hire Nepali Workers for ${c.short}`,
  summary: c.overview,
  jsonLd: [
    { '@context': 'https://schema.org', '@type': 'Service', name: `Nepali workforce recruitment for ${c.short}`, provider: { '@type': 'EmploymentAgency', name: COMPANY.name }, areaServed: c.short },
    faqLd(c.faqs),
  ],
});

export const postSeo = (p: Post): SeoEntry => ({
  path: `/blog/${p.slug}`,
  title: p.title,
  description: p.excerpt,
  h1: p.title,
  summary: p.excerpt,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    author: { '@type': 'Organization', name: COMPANY.name },
    publisher: { '@type': 'Organization', name: COMPANY.name },
  },
});

export const marketSeo = (m: Market): SeoEntry => ({
  path: `/accounting-outsourcing/${m.slug}`,
  title: m.title,
  description: `${m.intro.slice(0, 150).trim()}…`,
  h1: m.headline,
  summary: m.intro,
  jsonLd: faqLd(m.faqs),
});

export const allSeoEntries = (): SeoEntry[] => [
  ...Object.values(staticSeo),
  ...markets.map(marketSeo),
  ...countries.map(countrySeo),
  ...blogPosts.map(postSeo),
];
