import { Link } from 'react-router-dom';
import { BadgeCheck, Clock, Lock, Users } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { staticSeo } from '@/data/seoRoutes';
import OutsourcingForm from '@/components/OutsourcingForm';
import { PostCard, SectionHead } from '@/components/siteParts';
import { engagementModels, markets, outFaqs, outServices, securityPractices } from '@/data/outsourcing';
import { blogPosts } from '@/data/blogPosts';

const AccountingOutsourcing = () => {
  useSeo(staticSeo['/accounting-outsourcing']);
  const posts = blogPosts.filter((p) => p.category === 'Accounting & Payroll').slice(0, 3);

  return (
    <>
      <section className="border-b border-border">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-4">Accounting &amp; payroll outsourcing from Nepal</p>
            <h1 className="text-4xl font-semibold md:text-5xl">Remote accountants in Nepal, working inside your systems.</h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Bookkeeping, payables and receivables, payroll preparation and management reporting for accounting practices, colleges and growing businesses in Australia, New Zealand, the UK and Europe. Your registered professionals keep control of advice and filings.
            </p>
            <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
              {['Dedicated accountants or back-office teams', 'Work in your Xero, MYOB, QuickBooks or other system', 'Paid pilot before you scale', 'Written confidentiality and data terms'].map((t) => (
                <li key={t} className="flex gap-2"><BadgeCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'hsl(var(--ok))' }} aria-hidden />{t}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#request" className="btn-cta">Request an accounting team</a>
              <Link to="/payroll-nepal" className="btn-line">Payroll in Nepal</Link>
            </div>
          </div>
          <div className="lg:col-span-6" id="request"><OutsourcingForm source="Accounting outsourcing page" compact intro="Tell us your market, systems and volumes. We reply with a scoped pilot." /></div>
        </div>
      </section>

      <section className="wrap py-16">
        <SectionHead eyebrow="Markets" title="Built for the markets where capacity is hardest to hire." />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {markets.map((m) => (
            <Link key={m.slug} to={`/accounting-outsourcing/${m.slug}`} className="panel p-5 hover:shadow-md">
              <h3 className="text-xl font-semibold">{m.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{m.headline}</p>
              <span className="mt-3 block text-sm font-semibold">See how it works →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-16">
        <div className="wrap">
          <SectionHead eyebrow="Services" title="What your Nepal-based team can take on." />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {outServices.map((s) => (
              <div key={s.id} className="panel p-6">
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
                <ul className="mt-3 space-y-1.5 text-sm">{s.tasks.map((t) => <li key={t} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden />{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 md:grid-cols-2">
        <div>
          <h2 className="flex items-center gap-2 text-3xl font-semibold"><Users className="h-6 w-6" aria-hidden />How we work with you</h2>
          <div className="mt-5 space-y-4">
            {engagementModels.map((m) => <div key={m.name}><h3 className="text-lg font-semibold">{m.name}</h3><p className="text-sm text-muted-foreground">{m.text}</p></div>)}
          </div>
        </div>
        <div>
          <h2 className="flex items-center gap-2 text-3xl font-semibold"><Lock className="h-6 w-6" aria-hidden />Security and boundaries</h2>
          <ul className="mt-5 space-y-3 text-sm">{securityPractices.map((x) => <li key={x} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden />{x}</li>)}</ul>
          <p className="mt-5 rounded-md border border-border bg-muted p-3 text-sm"><Clock className="mr-1 inline h-4 w-4" aria-hidden /> Our team prepares and processes. Regulated work such as tax lodgement, statutory sign-off and advice stays with your registered local professional.</p>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-16">
        <div className="wrap">
          <SectionHead title="Start small, then scale." text="1. Scoping call. 2. Interview shortlisted accountants. 3. Paid pilot on one defined task. 4. Review results and scale to more workflows." />
        </div>
      </section>

      <section className="wrap py-16">
        <h2 className="text-3xl font-semibold">Frequently asked questions</h2>
        <div className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
          {outFaqs.map((f) => <details key={f.q} className="p-5"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2 text-muted-foreground">{f.a}</p></details>)}
        </div>
      </section>

      <section className="wrap pb-16">
        <h2 className="text-3xl font-semibold">Related articles</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} p={p} />)}</div>
      </section>
    </>
  );
};

export default AccountingOutsourcing;
