import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User, Share2 } from "lucide-react";
import { getBlogPostById, blogPosts } from "@/data/blogPosts";

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const post = id ? getBlogPostById(id) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!post) return;

    const prevTitle = document.title;
    document.title = `${post.title} | Best HR Solutions Blog`;

    const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", post.metaDescription);
    setMeta("og:title", post.title, "property");
    setMeta("og:description", post.metaDescription, "property");
    setMeta("og:image", post.imageSrc, "property");
    setMeta("og:type", "article", "property");

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.href;

    return () => {
      document.title = prevTitle;
    };
  }, [post]);

  if (!post) {
    return (
      <div className="pt-32 pb-16 px-6 md:px-12 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Blog post not found</h1>
        <Link to="/blog" className="text-psyco-green-DEFAULT hover:text-psyco-green-light inline-flex items-center">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6 md:px-12 mb-8">
        <Link
          to="/blog"
          className="inline-flex items-center text-psyco-green-DEFAULT hover:text-psyco-green-light transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blog
        </Link>
      </div>

      <article className="max-w-4xl mx-auto px-6 md:px-12">
        <header className="mb-8">
          <div className="mb-4">
            <span className="bg-psyco-green-DEFAULT px-3 py-1 text-xs font-medium text-white rounded-full">
              {post.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">{post.title}</h1>
          <div className="flex flex-wrap items-center text-sm text-gray-400 gap-4 md:gap-6">
            <div className="flex items-center"><Calendar className="h-4 w-4 mr-2" /><span>{post.date}</span></div>
            <div className="flex items-center"><Clock className="h-4 w-4 mr-2" /><span>{post.readTime}</span></div>
            <div className="flex items-center"><User className="h-4 w-4 mr-2" /><span>{post.author}</span></div>
          </div>
        </header>

        <div className="mb-10 rounded-lg overflow-hidden bg-psyco-black-light">
          <img
            src={post.imageSrc}
            alt={post.title}
            loading="lazy"
            className="w-full h-auto"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/placeholder.svg";
            }}
          />
        </div>

        <div className="prose prose-invert max-w-none">
          {post.content.map((section, index) => {
            if (section.type === "paragraph") {
              return <p key={index} className="text-gray-300 mb-6">{section.text}</p>;
            }
            if (section.type === "heading") {
              return <h2 key={index} className="text-2xl font-bold text-white mt-10 mb-4">{section.text}</h2>;
            }
            if (section.type === "list") {
              return (
                <ul key={index} className="list-disc pl-6 mb-6 text-gray-300">
                  {section.items?.map((item, i) => <li key={i} className="mb-2">{item}</li>)}
                </ul>
              );
            }
            if (section.type === "quote") {
              return (
                <blockquote key={index} className="border-l-4 border-psyco-green-DEFAULT pl-4 italic my-6">
                  <p className="text-gray-300 mb-2">"{section.text}"</p>
                  {section.author && <footer className="text-sm text-gray-400">— {section.author}</footer>}
                </blockquote>
              );
            }
            return null;
          })}
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800 flex items-center">
          <span className="text-gray-400 mr-4">Share this article:</span>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: post.title, url: window.location.href }).catch(() => {});
              } else {
                navigator.clipboard.writeText(window.location.href);
              }
            }}
            className="text-gray-400 hover:text-psyco-green-DEFAULT transition-colors"
            aria-label="Share"
          >
            <Share2 size={18} />
          </button>
        </div>

        {post.relatedPosts.length > 0 && (
          <section className="mt-16">
            <h3 className="text-xl font-bold text-white mb-6">Related Posts</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {post.relatedPosts.map((rid) => {
                const rp = getBlogPostById(rid);
                if (!rp) return null;
                return (
                  <Link
                    key={rid}
                    to={`/blog/${rid}`}
                    className="glassmorphism overflow-hidden card-hover block"
                  >
                    <div className="h-32 overflow-hidden bg-psyco-black-light">
                      <img
                        src={rp.imageSrc}
                        alt={rp.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = "/placeholder.svg";
                        }}
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-xs text-psyco-green-DEFAULT">{rp.category}</span>
                      <h4 className="text-base font-medium text-white mt-1 hover:text-psyco-green-light transition-colors line-clamp-2">
                        {rp.title}
                      </h4>
                      <div className="flex items-center text-xs text-gray-400 mt-2">
                        <Clock className="h-3 w-3 mr-1" /> {rp.readTime}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};

export default BlogDetail;

// keep this so build picks up data dependency even if tree-shaken
export const __posts = blogPosts;
