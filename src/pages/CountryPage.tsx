import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Scale } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { findCountry } from '@/data/countries';
import { findSector, processSteps } from '@/data/sectors';
import { blogPosts } from '@/data/blogPosts';
import InquiryForm from '@/components/InquiryForm';
import { PostCard, StatusBadge } from '@/components/siteParts';
import NotFound from './NotFound';

const CountryPage = () => {
  const { slug = '' } = useParams();
  const c = findCountry(slug);

  useSeo({
    title: c ? `Hire Nepali Workers for ${c.short}: Employer Guide` : 'Country not found',
    description: c ? `${c.overview.slice(0, 140).trim()}… Roles, permit steps, timeline and FAQs for hiring Nepali workers for ${c.short}.` : 'Country not found',
    path: `/countries/${slug}`,
    jsonLd: c ? [
      { '@context': 'https://schema.org', '@type': 'Service', name: `Nepali workforce recruitment for ${c.short}`, provider: { '@type': 'EmploymentAgency', name: 'Best HR Solutions Pvt. Ltd.' }, areaServed: c.short },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ] : undefined,
  });

  if (!c) return <NotFound />;
  const posts = blogPosts.filter((p) => p.countries.includes(c.slug)).slice(0, 3);
  const restricted = c.status === 'restricted';
  const steps = [
    processSteps[0],
    processSteps[1],
    processSteps[2],
    { title: c.permitStep, detail: 'Destination-side approval and Nepal-side attestation, prepared as one coordinated file.' },
    processSteps[4],
    processSteps[5],
  ];

  return (
    <>
      <section className="border-b border-border">
        <div className="wrap py-14">
          <p className="eyebrow mb-3">{c.region === 'gulf' ? 'Gulf / Middle East' : 'Europe'} corridor</p>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-semibold md:text-5xl">Hire Nepali Workers for {c.short}</h1>
            <StatusBadge status={c.status} />
          </div>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">{c.overview}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#request" className="btn-cta">{restricted ? 'Request advisory' : `Hire Nepali Workers for ${c.short}`}</a>
            <Link to="/countries" className="btn-line">All countries</Link>
          </div>
        </div>
      </section>

      <section className="wrap pt-10">
        <div className={`flex gap-3 rounded-lg border p-4 text-sm ${restricted ? 'border-red-300 bg-red-50' : 'border-border bg-muted/60'}`} role="note">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p><strong>Corridor status: </strong>{c.statusNote}</p>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">In-demand sectors and roles</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {c.demand.map((id) => <span key={id} className="badge border-border bg-muted">{findSector(id)?.name}</span>)}
          </div>
          <ul className="mt-5 grid gap-2 text-sm">
            {c.roles.map((r) => <li key={r} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'hsl(var(--ok))' }} aria-hidden />{r}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-semibold"><Scale className="h-5 w-5" aria-hidden />Compliance overview</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {c.compliance.map((x) => <li key={x} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden />{x}</li>)}
          </ul>
          <p className="mt-5 text-sm text-muted-foreground"><strong>Indicative timeline: </strong>{c.timeline}</p>
        </div>
      </section>

      {!restricted && (
        <section className="border-y border-border bg-muted/40 py-14">
          <div className="wrap">
            <h2 className="text-2xl font-semibold">Recruitment and mobilisation workflow for {c.short}</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {steps.map((st, i) => (
                <li key={st.title} className="panel p-5">
                  <span className="text-xs font-semibold text-muted-foreground">Step {i + 1}</span>
                  <h3 className="mt-1 text-lg font-semibold">{st.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{st.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="wrap grid gap-10 py-14 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">Employer notes</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {c.notes.map((n) => <li key={n} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden />{n}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Employer FAQs: {c.short}</h2>
          <div className="mt-5 divide-y divide-border rounded-lg border border-border bg-card">
            {c.faqs.map((f) => (
              <details key={f.q} className="p-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2 text-sm text-muted-foreground">{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section id="request" className="wrap pb-14">
        <div className="mx-auto max-w-4xl scroll-mt-28">
          <InquiryForm
            key={c.slug}
            defaultCountry={c.short}
            source={`Country page: ${c.short}`}
            advisory={restricted}
            title={restricted ? `Advisory request: ${c.short}` : `Hire Nepali Workers for ${c.short}`}
            intro={restricted ? undefined : `Your country is preselected. Tell us roles and numbers and we will confirm current requirements.`}
          />
        </div>
      </section>

      {posts.length > 0 && (
        <section className="wrap pb-6">
          <h2 className="text-2xl font-semibold">Related articles</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} p={p} />)}</div>
        </section>
      )}
    </>
  );
};

export default CountryPage;
