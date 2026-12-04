import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, Scale } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { marketSeo } from '@/data/seoRoutes';
import { findMarket, outServices } from '@/data/outsourcing';
import OutsourcingForm from '@/components/OutsourcingForm';
import NotFound from './NotFound';

const OutsourcingMarket = () => {
  const { market = '' } = useParams();
  const m = findMarket(market);
  useSeo(m ? marketSeo(m) : { title: 'Page not found', description: 'Page not found' });
  if (!m) return <NotFound />;

  const countryOption = ['Australia', 'New Zealand', 'United Kingdom'].includes(m.name) ? m.name : 'Other European country';

  return (
    <>
      <section className="border-b border-border">
        <div className="wrap py-14">
          <Link to="/accounting-outsourcing" className="text-sm font-semibold">← Accounting &amp; payroll outsourcing</Link>
          <p className="eyebrow mt-6 mb-3">{m.name}</p>
          <h1 className="max-w-3xl text-4xl font-semibold md:text-5xl">{m.headline}</h1>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">{m.intro}</p>
          <div className="mt-7"><a href="#request" className="btn-cta">Request a team for {m.name}</a></div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">Why teams choose Nepal</h2>
          <ul className="mt-5 grid gap-2 text-sm">{m.why.map((w) => <li key={w} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'hsl(var(--ok))' }} aria-hidden />{w}</li>)}</ul>
          <h2 className="mt-10 text-2xl font-semibold">Who it suits</h2>
          <ul className="mt-5 space-y-2 text-sm">{m.fit.map((w) => <li key={w} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden />{w}</li>)}</ul>
        </div>
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-semibold"><Clock className="h-5 w-5" aria-hidden />Working hours</h2>
          <p className="mt-4 text-sm text-muted-foreground">{m.overlap}</p>
          <h2 className="mt-10 flex items-center gap-2 text-2xl font-semibold"><Scale className="h-5 w-5" aria-hidden />Compliance and boundaries</h2>
          <ul className="mt-5 space-y-3 text-sm">{m.compliance.map((c) => <li key={c} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden />{c}</li>)}</ul>
          <p className="mt-4 text-xs text-muted-foreground">General information, not legal or tax advice. Confirm requirements with your registered professional.</p>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-14">
        <div className="wrap">
          <h2 className="text-2xl font-semibold">Services your team can cover</h2>
          <div className="mt-6 flex flex-wrap gap-2">{outServices.filter((s) => s.id !== 'nepal-compliance').map((s) => <span key={s.id} className="badge border-border bg-card">{s.name}</span>)}</div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">Questions from {m.name} clients</h2>
          <div className="mt-5 divide-y divide-border rounded-lg border border-border bg-card">
            {m.faqs.map((f) => <details key={f.q} className="p-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2 text-sm text-muted-foreground">{f.a}</p></details>)}
          </div>
        </div>
        <div id="request" className="scroll-mt-28">
          <OutsourcingForm key={m.slug} defaultCountry={countryOption} source={`Accounting market page: ${m.name}`} compact title={`Request a team for ${m.name}`} />
        </div>
      </section>
    </>
  );
};

export default OutsourcingMarket;
