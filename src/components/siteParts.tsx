import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Country, CorridorStatus } from '@/data/countries';
import { statusLabel } from '@/data/countries';
import { findSector } from '@/data/sectors';
import type { Post } from '@/data/blogPosts';
import { readingMinutes } from '@/data/blogPosts';

const statusStyle: Record<CorridorStatus, React.CSSProperties> = {
  open: { color: 'hsl(156 62% 22%)', background: 'hsl(156 50% 92%)', borderColor: 'hsl(156 40% 75%)' },
  conditional: { color: 'hsl(32 80% 26%)', background: 'hsl(40 90% 90%)', borderColor: 'hsl(36 70% 70%)' },
  restricted: { color: 'hsl(350 70% 32%)', background: 'hsl(350 80% 94%)', borderColor: 'hsl(350 60% 78%)' },
};

export const StatusBadge = ({ status }: { status: CorridorStatus }) => (
  <span className="badge" style={statusStyle[status]}>{statusLabel[status]}</span>
);

export const SectionHead = ({ eyebrow, title, text, className = '' }: { eyebrow?: string; title: string; text?: string; className?: string }) => (
  <div className={`max-w-2xl ${className}`}>
    {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
    <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>
    {text && <p className="mt-3 text-lg text-muted-foreground">{text}</p>}
  </div>
);

export const CountryCard = ({ c }: { c: Country }) => (
  <Link to={`/countries/${c.slug}`} className="panel group flex h-full flex-col p-5 transition-shadow hover:shadow-md">
    <div className="flex items-start justify-between gap-3">
      <h3 className="text-xl font-semibold">{c.short}</h3>
      <StatusBadge status={c.status} />
    </div>
    <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{c.overview}</p>
    <p className="mt-3 text-xs text-muted-foreground">
      {c.demand.slice(0, 3).map((id) => findSector(id)?.name.split(' & ')[0]).join(' · ')}
    </p>
    <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold">
      Hire for {c.short} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </span>
  </Link>
);

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const PostCard = ({ p }: { p: Post }) => (
  <Link to={`/blog/${p.slug}`} className="panel group flex h-full flex-col p-5 transition-shadow hover:shadow-md">
    <p className="eyebrow">{p.category}</p>
    <h3 className="mt-2 text-xl font-semibold group-hover:underline">{p.title}</h3>
    <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</p>
    <p className="mt-auto pt-4 text-xs text-muted-foreground">{formatDate(p.date)} · {readingMinutes(p)} min read</p>
  </Link>
);

export const CtaBand = ({ title, text, to = '/contact#request', label = 'Request Manpower' }: { title: string; text: string; to?: string; label?: string }) => (
  <section className="bg-primary text-primary-foreground">
    <div className="wrap flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold">{title}</h2>
        <p className="mt-2 text-primary-foreground/80">{text}</p>
      </div>
      <Link to={to} className="btn-cta shrink-0">{label}</Link>
    </div>
  </section>
);
