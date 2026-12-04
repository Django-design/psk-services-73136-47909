export type PostCategory = 'Gulf / Middle East' | 'Europe' | 'Employer Guides' | 'Accounting & Payroll';

export interface PostSection {
  h: string;
  p: string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO yyyy-mm-dd
  category: PostCategory;
  countries: string[]; // country slugs; empty for general guides
  takeaways?: string[];
  sections: PostSection[];
}

export const s = (h: string, ...p: string[]): PostSection => ({ h, p });

export const readingMinutes = (post: Post) => {
  const words = post.sections.reduce((n, sec) => n + [sec.h, ...sec.p].join(' ').split(/\s+/).length, 0);
  return Math.max(2, Math.round(words / 200));
};
