// Build-time SEO pre-render (no headless browser needed).
// After `vite build`, writes dist/<route>/index.html for every route with the correct
// <title>, description, canonical, Open Graph tags, JSON-LD and a short HTML summary.
// The React app still takes over in the browser; crawlers and link previews get real content.
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { allSeoEntries } from "./src/data/seoRoutes";
import { COMPANY, withBrand } from "./src/data/company";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const setTag = (html: string, pattern: RegExp, tag: string) =>
  pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `    ${tag}\n  </head>`);

export default function seoPrerender(): Plugin {
  let outDir = "dist";
  return {
    name: "seo-prerender",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const templatePath = path.join(outDir, "index.html");
      if (!fs.existsSync(templatePath)) return;
      const template = fs.readFileSync(templatePath, "utf8");
      let written = 0;

      for (const e of allSeoEntries()) {
        const title = withBrand(e.title);
        const url = `${COMPANY.site}${e.path === "/" ? "" : e.path}`;
        let html = template;

        html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
        html = setTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(e.description)}" />`);
        html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`);
        html = setTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(e.description)}" />`);
        html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${esc(url)}" />`);
        html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${esc(url)}" />`);

        if (e.jsonLd) {
          // id matches the one useSeo uses, so the client replaces it instead of duplicating it
          const json = JSON.stringify(e.jsonLd).replace(/</g, "\\u003c");
          html = html.replace("</head>", `    <script id="page-jsonld" type="application/ld+json">${json}</script>\n  </head>`);
        }

        const body = `<main><h1>${esc(e.h1)}</h1><p>${esc(e.summary)}</p><nav><a href="/">Home</a> <a href="/employers">For employers</a> <a href="/countries">Countries</a> <a href="/blog">Insights</a> <a href="/contact">Contact</a></nav></main>`;
        html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

        const file = e.path === "/" ? templatePath : path.join(outDir, e.path.slice(1), "index.html");
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
        written++;
      }
      console.log(`[seo-prerender] wrote ${written} pages`);
    },
  };
}
