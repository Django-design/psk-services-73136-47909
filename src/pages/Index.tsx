import { Link } from 'react-router-dom';
import { BadgeCheck, ClipboardCheck, FileText, ShieldCheck, Users } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { staticSeo } from '@/data/seoRoutes';
import InquiryForm from '@/components/InquiryForm';
import { CountryCard, CtaBand, PostCard, SectionHead } from '@/components/siteParts';
import { gulfCountries, europeCountries, employerFaqs } from '@/data/countries';
import { sectors, processSteps, valueBlocks } from '@/data/sectors';
import { blogPosts } from '@/data/blogPosts';
import { COMPANY } from '@/data/company';

const icons = [ShieldCheck, ClipboardCheck, BadgeCheck, FileText, Users];

const Index = () => {
  useSeo(staticSeo['/']);

  return (
    <>
      <section className="border-b border-border">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-4">For overseas employers, contractors and staffing agencies</p>
            <h1 className="text-4xl font-semibold md:text-6xl">Vetted Nepali workforce for the Gulf and Europe.</h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              {COMPANY.name} is a licensed recruitment company in Nepal. We source, trade-test, document and mobilise workers, and we tell you plainly what each corridor allows before you commit.
            </p>
            <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
              {['Licensed in Nepal (DoFE No. ' + COMPANY.licence + ')', 'Compliance checked per corridor', 'Practical trade testing', 'Written, transparent cost terms'].map((t) => (
                <li key={t} className="flex gap-2"><BadgeCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'hsl(var(--ok))' }} aria-hidden />{t}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#request" className="btn-cta">Request Manpower</a>
              <Link to="/countries" className="btn-line">Explore 20 country corridors</Link>
            </div>
          </div>
          <div className="lg:col-span-6" id="request">
            <InquiryForm source="Homepage hero" compact title="Demand inquiry" intro="Tell us what you need. We confirm the corridor and reply with a plan." />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted/50">
        <div className="wrap grid gap-6 py-8 text-sm md:grid-cols-4">
          {[['20', 'country corridors covered'], ['7', 'sector talent pools'], ['6', 'steps from demand to deployment'], ['1', 'point of contact end to end']].map(([n, l]) => (
            <div key={l}><p className="text-3xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{n}</p><p className="text-muted-foreground">{l}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap py-20">
        <SectionHead eyebrow="Why employers choose us" title="Compliance, verification and clarity in one process." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {valueBlocks.map((v, i) => {
            const Icon = icons[i];
            return (
              <div key={v.title} className="panel p-6">
                <Icon className="h-6 w-6" aria-hidden />
                <h3 className="mt-4 text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-20">
        <div className="wrap">
          <SectionHead eyebrow="Country corridors" title="Twenty markets, each with its own rules." text="Every country page shows current corridor status, in-demand roles, permit steps and employer FAQs." />
          <h3 className="mt-10 text-lg font-semibold">Gulf / Middle East</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {gulfCountries.map((c) => <Link key={c.slug} to={`/countries/${c.slug}`} className="panel px-4 py-3 text-sm font-semibold hover:shadow-md">{c.short}</Link>)}
          </div>
          <h3 className="mt-8 text-lg font-semibold">Europe</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {europeCountries.map((c) => <Link key={c.slug} to={`/countries/${c.slug}`} className="panel px-4 py-3 text-sm font-semibold hover:shadow-md">{c.short}</Link>)}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[europeCountries[0], gulfCountries[0], europeCountries[9]].map((c) => <CountryCard key={c.slug} c={c} />)}
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <SectionHead eyebrow="Sector talent pools" title="Pre-screened by trade." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s) => (
            <div key={s.id} className="panel p-6">
              <h3 className="text-xl font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.summary}</p>
              <p className="mt-3 text-xs text-muted-foreground">{s.roles.slice(0, 4).join(', ')}…</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-20">
        <div className="wrap">
          <SectionHead eyebrow="How it works" title="From demand letter to arrival." />
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((p, i) => (
              <li key={p.title} className="panel p-6">
                <span className="text-sm font-semibold text-muted-foreground">Step {i + 1}</span>
                <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-border bg-primary text-primary-foreground">
        <div className="wrap grid gap-8 py-16 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <p className="eyebrow mb-3 text-primary-foreground/60">Beyond recruitment</p>
            <h2 className="text-3xl font-semibold md:text-4xl">Need accountants, not relocation? Hire a remote accounting team in Nepal.</h2>
            <p className="mt-3 max-w-2xl text-primary-foreground/80">Bookkeeping, payables, payroll preparation and reporting for firms, colleges and businesses in Australia, New Zealand, the UK and Europe, plus payroll for companies operating in Nepal.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Link to="/accounting-outsourcing" className="btn-cta">Accounting outsourcing</Link>
            <Link to="/payroll-nepal" className="btn border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10">Payroll in Nepal</Link>
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <div className="flex items-end justify-between gap-4">
          <SectionHead eyebrow="Employer insights" title="Practical guides by country." />
          <Link to="/blog" className="hidden text-sm font-semibold md:block">All articles →</Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{blogPosts.slice(0, 3).map((p) => <PostCard key={p.slug} p={p} />)}</div>
      </section>

      <section className="wrap pb-20">
        <SectionHead eyebrow="Employer FAQs" title="Straight answers." />
        <div className="mt-8 divide-y divide-border rounded-lg border border-border bg-card">
          {employerFaqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold marker:content-none">{f.q}</summary>
              <p className="mt-2 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand title="Ready to discuss your manpower requirement?" text="Share roles, numbers and timeline. We will confirm which corridor fits and what it takes." />
    </>
  );
};

export default Index;
