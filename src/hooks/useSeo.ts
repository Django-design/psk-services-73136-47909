import { useEffect } from 'react';
import { COMPANY } from '@/data/company';

interface SeoInput {
  title: string;
  description: string;
  path?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export const useSeo = ({ title, description, path, jsonLd }: SeoInput) => {
  const ld = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const fullTitle = title.includes(COMPANY.short) ? title : `${title} | ${COMPANY.short}`;
    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', COMPANY.name);

    const url = `${COMPANY.site}${path ?? window.location.pathname}`;
    setMeta('property', 'og:url', url);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const id = 'page-jsonld';
    document.getElementById(id)?.remove();
    if (ld) {
      const script = document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      script.text = ld;
      document.head.appendChild(script);
    }
    return () => document.getElementById(id)?.remove();
  }, [title, description, path, ld]);
};

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'EmploymentAgency',
  name: COMPANY.name,
  url: COMPANY.site,
  email: COMPANY.email,
  telephone: COMPANY.whatsapp,
  address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
};
