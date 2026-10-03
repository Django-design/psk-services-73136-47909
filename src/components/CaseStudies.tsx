import React from 'react';
import { PlayCircle } from 'lucide-react';

export interface CaseStudy { title: string; summary: string; country?: string }
export interface VideoTestimonial { company: string; person: string; videoUrl: string }

/** Embeds a video testimonial (YouTube/Vimeo embed URL). Lazy-loaded to protect page speed. */
export const VideoTestimonialCard = ({ company, person, videoUrl }: VideoTestimonial) => (
  <figure className="glassmorphism overflow-hidden">
    <div className="aspect-video bg-muted">
      <iframe src={videoUrl} title={`${company} testimonial`} loading="lazy" className="w-full h-full"
        allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
    </div>
    <figcaption className="p-4">
      <p className="font-semibold text-foreground">{person}</p>
      <p className="text-sm text-muted-foreground">{company}</p>
    </figcaption>
  </figure>
);

export const VideoTestimonialPlaceholder = () => (
  <div className="glassmorphism aspect-video flex flex-col items-center justify-center text-center p-6">
    <PlayCircle className="h-10 w-10 text-primary mb-3" />
    <p className="text-sm text-muted-foreground">Client video testimonials coming soon</p>
  </div>
);

export const CaseStudyCard = ({ title, summary, country }: CaseStudy) => (
  <article className="glassmorphism p-6 card-hover">
    {country && <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">{country}</p>}
    <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground">{summary}</p>
  </article>
);
