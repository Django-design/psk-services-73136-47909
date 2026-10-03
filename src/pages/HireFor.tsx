import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, Scale } from 'lucide-react';
import { findHireCountry } from '@/data/hireCountries';
import ManpowerInquiryForm from '@/components/ManpowerInquiryForm';
import { CaseStudyCard, VideoTestimonialPlaceholder } from '@/components/CaseStudies';
import NotFound from './NotFound';

const HireFor = ({ slug }: { slug: string }) => {
  const c = findHireCountry(slug);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (c) document.title = `Hire Nepali Workers for ${c.name} | Best HR Solutions`;
  }, [c]);
  if (!c) return <NotFound />;

  return (
    <div className="pt-28">
      <section className="px-6 md:px-12 pb-12">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-semibold text-primary mb-3">For International Employers</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4">Hire Nepali Workforce for {c.name}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">{c.intro}</p>
          <a href="#quote" className="inline-block mt-6 bg-primary text-primary-foreground font-semibold py-3 px-6 rounded-lg hover:opacity-90">Request Manpower</a>
        </div>
      </section>

      <section className="px-6 md:px-12 py-12 bg-card/40">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground mb-4"><Scale className="h-6 w-6 text-primary" />Legal compliance</h2>
            <ul className="space-y-3">{c.compliance.map((x) => <li key={x} className="flex gap-2 text-muted-foreground"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" />{x}</li>)}</ul>
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground mb-4"><FileText className="h-6 w-6 text-primary" />Documents checklist</h2>
            <ul className="space-y-3">{c.documents.map((x) => <li key={x} className="flex gap-2 text-muted-foreground"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" />{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 py-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-6">Recruitment timeline</h2>
          <ol className="relative border-l border-border ml-3 space-y-6">
            {c.timeline.map((t, i) => (
              <li key={t.step} className="pl-6">
                <span className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
                <p className="font-semibold text-foreground">{t.step}</p>
                <p className="text-sm text-muted-foreground">{t.duration}</p>
              </li>
            ))}
          </ol>
          <p className="text-xs text-muted-foreground mt-6">Timelines are indicative and depend on government processing.</p>
        </div>
      </section>

      <section className="px-6 md:px-12 py-12 bg-card/40">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <CaseStudyCard {...c.caseStudy} country={c.name} />
          <VideoTestimonialPlaceholder />
        </div>
      </section>

      <section id="quote" className="px-6 md:px-12 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">Get a manpower quote for {c.name}</h2>
          <ManpowerInquiryForm />
          <p className="text-center text-sm text-muted-foreground mt-6">Looking for a job instead? <Link to="/careers" className="text-primary underline">See vacancies</Link></p>
        </div>
      </section>
    </div>
  );
};

export default HireFor;
