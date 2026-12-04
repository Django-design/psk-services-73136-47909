import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { gulfCountries, europeCountries } from '@/data/countries';
import { COMPANY } from '@/data/company';

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors hover:text-foreground ${isActive ? 'text-foreground' : 'text-foreground/70'}`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const loc = useLocation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); setMenu(false); }, [loc.pathname]);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setMenu(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="hidden border-b border-border bg-primary text-primary-foreground md:block">
        <div className="wrap flex items-center justify-between py-1.5 text-xs">
          <span>Licensed Nepal foreign-employment recruiter · Licence No. {COMPANY.licence}</span>
          <span className="flex items-center gap-5">
            <a href={`mailto:${COMPANY.email}`} className="hover:underline">{COMPANY.email}</a>
            <Link to="/careers" className="hover:underline">Job seekers</Link>
          </span>
        </div>
      </div>

      <div className="wrap flex h-16 items-center justify-between">
        <Link to="/" className="flex flex-col leading-none" aria-label={`${COMPANY.short} home`}>
          <span className="text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>Best HR Solutions</span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Nepal · Gulf · Europe</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <NavLink to="/employers" className={linkCls}>For Employers</NavLink>
          <div className="relative" ref={ref}>
            <button type="button" className="flex items-center gap-1 text-sm font-medium text-foreground/70 hover:text-foreground" aria-expanded={menu} aria-haspopup="true" onClick={() => setMenu((m) => !m)}>
              Countries <ChevronDown className="h-4 w-4" aria-hidden />
            </button>
            {menu && (
              <div className="absolute left-1/2 top-full z-50 mt-3 w-[34rem] -translate-x-1/2 rounded-lg border border-border bg-card p-5 shadow-xl">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="eyebrow mb-2">Gulf / Middle East</p>
                    <ul className="space-y-1">{gulfCountries.map((c) => <li key={c.slug}><Link className="block py-0.5 text-sm hover:underline" to={`/countries/${c.slug}`}>{c.short}</Link></li>)}</ul>
                  </div>
                  <div>
                    <p className="eyebrow mb-2">Europe</p>
                    <ul className="space-y-1">{europeCountries.map((c) => <li key={c.slug}><Link className="block py-0.5 text-sm hover:underline" to={`/countries/${c.slug}`}>{c.short}</Link></li>)}</ul>
                  </div>
                </div>
                <Link to="/countries" className="mt-4 block border-t border-border pt-3 text-sm font-semibold">View all 20 corridors →</Link>
              </div>
            )}
          </div>
          <NavLink to="/accounting-outsourcing" className={linkCls}>Accounting &amp; Payroll</NavLink>
          <NavLink to="/blog" className={linkCls}>Insights</NavLink>
          <NavLink to="/about" className={linkCls}>About</NavLink>
          <NavLink to="/contact" className={linkCls}>Contact</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact#request" className="btn-cta hidden px-4 py-2.5 xl:inline-flex">Request Manpower / Demand Inquiry</Link>
          <Link to="/contact#request" className="btn-cta px-3 py-2 text-xs sm:px-4 sm:text-sm xl:hidden">Request Manpower</Link>
          <button type="button" className="rounded-md border border-border p-2 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background lg:hidden" aria-label="Mobile">
          <div className="wrap space-y-1 py-4">
            {[['/employers', 'For Employers'], ['/countries', 'Countries'], ['/accounting-outsourcing', 'Accounting & Payroll'], ['/blog', 'Insights'], ['/about', 'About'], ['/contact', 'Contact'], ['/careers', 'Job seekers']].map(([to, label]) => (
              <Link key={to} to={to} className="block rounded-md px-2 py-2.5 text-base font-medium hover:bg-muted">{label}</Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
