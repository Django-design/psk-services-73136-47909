import { Link } from 'react-router-dom';
import { useSeo } from '@/hooks/useSeo';
import InquiryForm from '@/components/InquiryForm';
import { SectionHead } from '@/components/siteParts';
import { sectors, processSteps, valueBlocks } from '@/data/sectors';
import { employerFaqs } from '@/data/countries';

const needs = [
  'Company registration and authorised-signatory details',
  'Job titles, number of workers and fixed wage for each role',
  'Hours, overtime rules, accommodation, food, transport and medical cover',
  'Contract length, leave and who bears which cost',
  'Target start date and any site or project constraints',
];

const Employers = () => {
  useSeo({
    title: 'For Employers: Hire Nepali Workers Through a Licensed Recruiter',
    description: 'How overseas employers, contractors and staffing agencies hire trade-tested Nepali workers: compliance, verification, documentation, sectors and process.',
    path: '/employers',
    jsonLd: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: employerFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  });

  return (
    <>
      <section className="border-b border-border">
        <div className="wrap py-14">
          <p className="eyebrow mb-3">For employers</p>
          <h1 className="max-w-3xl text-4xl font-semibold md:text-5xl">A licensed, transparent route to skilled Nepali workers.</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            We act as your Nepal-side partner for sourcing, testing, documentation and mobilisation, and we tell you early what is and is not possible in each corridor.
          </p>
          <div className="mt-7 flex gap-3"><a href="#request" className="btn-cta">Request Manpower</a><Link to="/countries" className="btn-line">Browse countries</Link></div>
        </div>
      </section>

      <section className="wrap py-16">
        <SectionHead title="What you get" />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {valueBlocks.map((v) => <div key={v.title} className="panel p-6"><h3 className="text-xl font-semibold">{v.title}</h3><p className="mt-2 text-sm text-muted-foreground">{v.text}</p></div>)}
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-16">
        <div className="wrap">
          <SectionHead title="Sector talent pools and how we verify them" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {sectors.map((s) => (
              <div key={s.id} className="panel p-6">
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.summary}</p>
                <p className="mt-3 text-sm"><strong>Roles: </strong>{s.roles.join(', ')}.</p>
                <p className="mt-2 text-sm"><strong>Verification: </strong>{s.verification}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold">What we need to start</h2>
          <ul className="mt-5 space-y-3">{needs.map((n) => <li key={n} className="flex gap-2 text-sm"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" aria-hidden />{n}</li>)}</ul>
          <h2 className="mt-10 text-3xl font-semibold">Costs, stated plainly</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            For Gulf destinations, Nepal’s free-visa, free-ticket policy places visa and air-ticket costs on the employer. For other destinations the allocation follows Nepali law and is itemised in writing before you sign. We do not use hidden fees or substituted terms.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-semibold">Our process</h2>
          <ol className="mt-5 space-y-4">
            {processSteps.map((p, i) => (
              <li key={p.title} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{i + 1}</span><div><p className="font-semibold">{p.title}</p><p className="text-sm text-muted-foreground">{p.detail}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="request" className="wrap pb-16"><div className="mx-auto max-w-4xl scroll-mt-28"><InquiryForm source="Employers page" title="Send us your demand" intro="Roles, numbers, country and timeline. We will confirm the corridor and next steps." /></div></section>
    </>
  );
};

export default Employers;
