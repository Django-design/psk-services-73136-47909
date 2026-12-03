import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { blogPosts } from '@/data/blogPosts';
import { countries, findCountry } from '@/data/countries';
import { PostCard } from '@/components/siteParts';
import InquiryForm from '@/components/InquiryForm';

type Filter = 'All' | 'Gulf / Middle East' | 'Europe' | 'Employer Guides';
const filters: Filter[] = ['All', 'Gulf / Middle East', 'Europe', 'Employer Guides'];

const Blog = () => {
  const [filter, setFilter] = useState<Filter>('All');
  const [country, setCountry] = useState('');
  const [q, setQ] = useState('');
  useSeo({
    title: 'Employer Insights: Hiring Nepali Workers in the Gulf and Europe',
    description: 'Practical, country-specific guides for employers hiring Nepali workers: compliance, timelines, retention and regional hiring trends across the Gulf, Middle East and Europe.',
    path: '/blog',
  });

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return blogPosts.filter((p) =>
      (filter === 'All' || p.category === filter) &&
      (!country || p.countries.includes(country)) &&
      (!term || (p.title + ' ' + p.excerpt + ' ' + p.countries.map((c) => findCountry(c)?.short ?? '').join(' ')).toLowerCase().includes(term)),
    );
  }, [filter, country, q]);

  return (
    <>
      <section className="border-b border-border">
        <div className="wrap py-14">
          <p className="eyebrow mb-3">Employer insights</p>
          <h1 className="max-w-3xl text-4xl font-semibold md:text-5xl">Hiring Nepali workers: country guides and employer playbooks.</h1>
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter articles">
            {filters.map((f) => (
              <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${filter === f ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:bg-muted'}`}>{f}</button>
            ))}
          </div>
          <div className="mt-5 grid gap-3 md:max-w-2xl md:grid-cols-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" aria-hidden />
              <input className="field pl-9" type="search" placeholder="Search articles" aria-label="Search articles" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <select className="field" aria-label="Filter by country" value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="">All countries</option>
              {countries.map((c) => <option key={c.slug} value={c.slug}>{c.short}</option>)}
            </select>
          </div>
        </div>
      </section>

      <section className="wrap py-12">
        <p className="mb-6 text-sm text-muted-foreground" aria-live="polite">{list.length} article{list.length === 1 ? '' : 's'}</p>
        {list.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <PostCard key={p.slug} p={p} />)}</div>
        ) : (
          <p className="panel p-8 text-center text-muted-foreground">No articles match. Try a different filter or search term.</p>
        )}
      </section>

      <section className="wrap pb-14"><div className="mx-auto max-w-4xl"><InquiryForm source="Blog index" title="Hiring from Nepal?" intro="Send your requirement and we will confirm the right corridor." compact /></div></section>
    </>
  );
};

export default Blog;
