import { useState } from 'react';
import { useSeo } from '@/hooks/useSeo';
import { countries, emergingCorridors } from '@/data/countries';
import { CountryCard, CtaBand } from '@/components/siteParts';

type Tab = 'all' | 'gulf' | 'europe';
const tabs: { id: Tab; label: string }[] = [
  { id: 'all', label: 'All 20' },
  { id: 'gulf', label: 'Gulf / Middle East' },
  { id: 'europe', label: 'Europe' },
];

const Countries = () => {
  const [tab, setTab] = useState<Tab>('all');
  useSeo({
    title: 'Hire Nepali Workers: 20 Country Corridors in the Gulf and Europe',
    description: 'Country-by-country guides for employers hiring Nepali workers: current corridor status, in-demand roles, permit steps and timelines for the Gulf, Middle East and Europe.',
    path: '/countries',
  });
  const list = countries.filter((c) => tab === 'all' || c.region === tab);

  return (
    <>
      <section className="border-b border-border">
        <div className="wrap py-14">
          <p className="eyebrow mb-3">Country corridors</p>
          <h1 className="max-w-3xl text-4xl font-semibold md:text-5xl">Hire Nepali workers across 20 Gulf, Middle East and European markets.</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Corridor status is shown on every page. Active, case-by-case or restricted, so you know what is lawful before you plan.
          </p>
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter by region">
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${tab === t.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:bg-muted'}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((c) => <CountryCard key={c.slug} c={c} />)}</div>
      </section>

      <section className="border-y border-border bg-muted/40 py-14">
        <div className="wrap">
          <h2 className="text-3xl font-semibold">Emerging EU corridors we monitor</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">Smaller or fast-changing markets where we assess each request individually and publish no promises.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {emergingCorridors.map((e) => (
              <div key={e.name} className="panel p-5"><h3 className="text-lg font-semibold">{e.name}</h3><p className="mt-1 text-sm text-muted-foreground">{e.note}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which corridor fits?" text="Tell us your sector, headcount and timeline. We will recommend the corridors that are realistic today." />
    </>
  );
};

export default Countries;
