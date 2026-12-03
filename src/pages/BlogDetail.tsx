import { Link, useParams } from 'react-router-dom';
import { useSeo } from '@/hooks/useSeo';
import { blogPosts, findPost, readingMinutes } from '@/data/blogPosts';
import { findCountry } from '@/data/countries';
import { formatDate, PostCard, StatusBadge } from '@/components/siteParts';
import InquiryForm from '@/components/InquiryForm';
import NotFound from './NotFound';

const BlogDetail = () => {
  const { slug = '' } = useParams();
  const post = findPost(slug);

  useSeo({
    title: post ? post.title : 'Article not found',
    description: post ? post.excerpt : 'Article not found',
    path: `/blog/${slug}`,
    jsonLd: post ? {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      author: { '@type': 'Organization', name: 'Best HR Solutions Pvt. Ltd.' },
      publisher: { '@type': 'Organization', name: 'Best HR Solutions Pvt. Ltd.' },
    } : undefined,
  });

  if (!post) return <NotFound />;
  const related = post.countries.map(findCountry).filter((c): c is NonNullable<typeof c> => !!c);
  const lead = related[0];
  const more = blogPosts
    .filter((p) => p.slug !== post.slug && (p.category === post.category || p.countries.some((c) => post.countries.includes(c))))
    .slice(0, 3);
  const midpoint = Math.ceil(post.sections.length / 2);

  return (
    <>
      <article>
        <header className="border-b border-border">
          <div className="wrap max-w-3xl py-12">
            <Link to="/blog" className="text-sm font-semibold">← All insights</Link>
            <p className="eyebrow mt-6">{post.category}</p>
            <h1 className="mt-2 text-4xl font-semibold md:text-5xl">{post.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
            <p className="mt-4 text-sm text-muted-foreground">Best HR Solutions editorial team · {formatDate(post.date)} · {readingMinutes(post)} min read</p>
          </div>
        </header>

        <div className="wrap max-w-3xl py-10">
          <div className="prose-article">
            {post.sections.map((sec, i) => (
              <section key={sec.h} className="mb-8">
                <h2 className="mb-3 text-2xl font-semibold">{sec.h}</h2>
                {sec.p.map((para) => <p key={para}>{para}</p>)}
                {i === midpoint - 1 && (
                  <aside className="my-8 rounded-lg border border-border bg-muted/60 p-5">
                    <p className="font-semibold">Planning to hire{lead ? ` for ${lead.short}` : ' from Nepal'}?</p>
                    <p className="mt-1 text-sm text-muted-foreground">Send roles, numbers and timeline. We confirm current requirements before you commit.</p>
                    <a href="#article-request" className="btn-cta mt-3">Request Manpower</a>
                  </aside>
                )}
              </section>
            ))}
          </div>

          {related.length > 0 && (
            <div className="panel my-10 p-5">
              <h2 className="text-xl font-semibold">Country corridors in this article</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {related.map((c) => (
                  <li key={c.slug} className="flex items-center justify-between gap-3 rounded-md border border-border p-3">
                    <Link to={`/countries/${c.slug}`} className="font-semibold hover:underline">Hire for {c.short} →</Link>
                    <StatusBadge status={c.status} />
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-1 text-sm text-muted-foreground">
                {related.slice(0, 2).map((c) => <div key={c.slug}><dt className="inline font-semibold text-foreground">{c.short} quick facts: </dt><dd className="inline">permit step: {c.permitStep}. {c.timeline}</dd></div>)}
              </dl>
            </div>
          )}

          <p className="text-xs text-muted-foreground">This article is general information for employers, not legal advice. Rules and timelines change; confirm current requirements with the Department of Foreign Employment and the destination authority.</p>
        </div>

        <div id="article-request" className="wrap max-w-3xl scroll-mt-28 pb-14">
          <InquiryForm
            defaultCountry={lead?.short}
            source={`Blog: ${post.slug}`}
            title={lead ? `Hire Nepali workers for ${lead.short}` : 'Request manpower'}
            intro="Tell us what you need and we will reply with the realistic path."
            compact
          />
        </div>
      </article>

      {more.length > 0 && (
        <section className="wrap pb-6">
          <h2 className="text-2xl font-semibold">Related articles</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">{more.map((p) => <PostCard key={p.slug} p={p} />)}</div>
        </section>
      )}
    </>
  );
};

export default BlogDetail;
