import { Link } from 'react-router-dom';
import { COMPANY, whatsappLink } from '@/data/company';
import { gulfCountries, europeCountries } from '@/data/countries';

const Footer = () => (
  <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
    <div className="wrap grid gap-10 py-14 md:grid-cols-12">
      <div className="md:col-span-4">
        <p className="text-2xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{COMPANY.name}</p>
        <p className="mt-3 max-w-sm text-sm text-primary-foreground/75">
          Licensed overseas recruitment and workforce solutions from Nepal for employers in the Gulf, the Middle East and Europe.
        </p>
        <dl className="mt-5 space-y-1.5 text-sm text-primary-foreground/85">
          <div><dt className="inline font-semibold">Licence: </dt><dd className="inline">DoFE No. {COMPANY.licence}</dd></div>
          {COMPANY.registrationNo && <div><dt className="inline font-semibold">Registration: </dt><dd className="inline">{COMPANY.registrationNo}</dd></div>}
          <div><dt className="inline font-semibold">Office: </dt><dd className="inline">{COMPANY.address || COMPANY.city}</dd></div>
          <div><dt className="inline font-semibold">Email: </dt><dd className="inline"><a className="underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd></div>
          <div><dt className="inline font-semibold">WhatsApp: </dt><dd className="inline"><a className="underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">{COMPANY.phoneDisplay}</a></dd></div>
        </dl>
      </div>

      <div className="md:col-span-2">
        <p className="eyebrow mb-3 text-primary-foreground/60">Gulf / Middle East</p>
        <ul className="space-y-1.5 text-sm">
          {gulfCountries.map((c) => <li key={c.slug}><Link className="text-primary-foreground/85 hover:underline" to={`/countries/${c.slug}`}>{c.short}</Link></li>)}
        </ul>
      </div>
      <div className="md:col-span-2">
        <p className="eyebrow mb-3 text-primary-foreground/60">Europe</p>
        <ul className="space-y-1.5 text-sm">
          {europeCountries.map((c) => <li key={c.slug}><Link className="text-primary-foreground/85 hover:underline" to={`/countries/${c.slug}`}>{c.short}</Link></li>)}
        </ul>
      </div>
      <div className="md:col-span-2">
        <p className="eyebrow mb-3 text-primary-foreground/60">Company</p>
        <ul className="space-y-1.5 text-sm">
          {[['/employers', 'For Employers'], ['/countries', 'All countries'], ['/accounting-outsourcing', 'Accounting outsourcing'], ['/payroll-nepal', 'Payroll in Nepal'], ['/blog', 'Insights'], ['/about', 'About'], ['/contact', 'Contact'], ['/careers', 'Job seekers']].map(([to, l]) => (
            <li key={to}><Link className="text-primary-foreground/85 hover:underline" to={to}>{l}</Link></li>
          ))}
        </ul>
      </div>
    </div>
    <div className="border-t border-primary-foreground/15">
      <div className="wrap flex flex-col gap-2 py-5 text-xs text-primary-foreground/65 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
        <p>Timelines and corridor status are indicative and depend on government decisions. Always confirm current rules before mobilisation.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
