import { useId, useState } from 'react';
import { z } from 'zod';
import { Check } from 'lucide-react';
import { toast } from 'sonner';
import { submitLead } from '@/lib/leads';
import { countries } from '@/data/countries';
import { sectors } from '@/data/sectors';
import { COMPANY, whatsappLink } from '@/data/company';

const headcounts = ['1–10', '11–50', '51–200', '200+'];
const timelines = ['Within 1 month', '1–3 months', '3–6 months', '6+ months', 'Not sure yet'];
const tiers = ['Skilled', 'Semi-skilled', 'Unskilled', 'Mixed'];
const destinations = [...countries.map((c) => c.short), 'Other / not sure'];

const schema = z.object({
  company_name: z.string().trim().min(1, 'Please enter your company name').max(200),
  contact_name: z.string().trim().min(1, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid work email').max(255),
  phone: z.string().trim().max(40).optional(),
  roles: z.string().trim().min(1, 'Please list the job roles you need').max(500),
  notes: z.string().trim().max(2000).optional(),
});

interface Props {
  defaultCountry?: string; // Country short name, e.g. "Romania"
  source: string; // where the form sits, saved with the lead
  title?: string;
  intro?: string;
  advisory?: boolean; // restricted corridors: advisory request only
  compact?: boolean;
}

const InquiryForm = ({ defaultCountry, source, title = 'Request manpower', intro, advisory = false, compact = false }: Props) => {
  const uid = useId();
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [d, setD] = useState({
    company_name: '', contact_name: '', email: '', phone: '', roles: '', notes: '',
    destination: defaultCountry && destinations.includes(defaultCountry) ? defaultCountry : '',
    industry: '', headcount: '', timeline: '', tier: '', website: '',
  });
  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setD((p) => ({ ...p, [k]: e.target.value }));
  const id = (k: string) => `${uid}-${k}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (d.website) return; // honeypot
    const parsed = schema.safeParse(d);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    if (!d.destination || !d.industry || !d.headcount || !d.timeline) { toast.error('Please complete country, sector, number of workers and timeline'); return; }
    setBusy(true);
    const message = [
      advisory ? 'ADVISORY REQUEST (restricted corridor)' : null,
      `Roles: ${parsed.data.roles}`,
      `Source: ${source}`,
      parsed.data.notes ? `Notes: ${parsed.data.notes}` : null,
    ].filter(Boolean).join('\n');
    const ok = await submitLead({
      company_name: parsed.data.company_name,
      contact_name: parsed.data.contact_name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      destination_country: d.destination,
      industry: d.industry,
      headcount: d.headcount,
      timeline: d.timeline,
      skill_tier: d.tier || 'Mixed',
      message,
    }, `${advisory ? '[Advisory] ' : ''}New demand inquiry: ${d.destination} – ${parsed.data.company_name} (${d.headcount} workers)`);
    setBusy(false);
    if (!ok) { toast.error('We could not send your request. Please try again or message us on WhatsApp.'); return; }
    setDone(true);
  };

  if (done) {
    return (
      <div className="panel p-8 text-center" role="status">
        <Check className="mx-auto mb-3 h-10 w-10" style={{ color: 'hsl(var(--ok))' }} aria-hidden />
        <h3 className="text-2xl font-semibold">Request received</h3>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          Thank you. Our team will review your requirement for {d.destination} and reply to {d.email}, normally within one business day.
        </p>
        <a className="btn-line mt-5" href={whatsappLink(`Hello, I just submitted a manpower request for ${d.destination}.`)} target="_blank" rel="noopener noreferrer">
          Message us on WhatsApp
        </a>
      </div>
    );
  }

  const Label = ({ k, children }: { k: string; children: React.ReactNode }) => (
    <label htmlFor={id(k)} className="mb-1 block text-xs font-semibold text-foreground/80">{children}</label>
  );

  return (
    <form onSubmit={submit} className="panel p-5 md:p-7" aria-labelledby={id('title')} noValidate>
      <h3 id={id('title')} className="text-2xl font-semibold">{title}</h3>
      {intro && <p className="mt-1 text-sm text-muted-foreground">{intro}</p>}
      {advisory && (
        <p className="mt-3 rounded-md border border-border bg-muted p-3 text-sm">
          We cannot mobilise new workers to this destination. Submit this form to get advice on compliant alternatives or to be told if the position changes.
        </p>
      )}

      <div className={`mt-5 grid gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div><Label k="company">Company name *</Label><input id={id('company')} className="field" value={d.company_name} onChange={set('company_name')} maxLength={200} autoComplete="organization" /></div>
        <div><Label k="name">Your name *</Label><input id={id('name')} className="field" value={d.contact_name} onChange={set('contact_name')} maxLength={120} autoComplete="name" /></div>
        <div><Label k="email">Work email *</Label><input id={id('email')} type="email" className="field" value={d.email} onChange={set('email')} maxLength={255} autoComplete="email" /></div>
        <div><Label k="phone">Phone / WhatsApp</Label><input id={id('phone')} className="field" value={d.phone} onChange={set('phone')} maxLength={40} autoComplete="tel" /></div>

        <div>
          <Label k="dest">Country of employment *</Label>
          <select id={id('dest')} className="field" value={d.destination} onChange={set('destination')}>
            <option value="">Select country</option>
            {destinations.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <Label k="industry">Industry / sector *</Label>
          <select id={id('industry')} className="field" value={d.industry} onChange={set('industry')}>
            <option value="">Select sector</option>
            {sectors.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
          </select>
        </div>
        <div>
          <Label k="headcount">Workers needed *</Label>
          <select id={id('headcount')} className="field" value={d.headcount} onChange={set('headcount')}>
            <option value="">Select range</option>
            {headcounts.map((h) => <option key={h} value={h}>{h}</option>)}
          </select>
        </div>
        <div>
          <Label k="timeline">Hiring timeline *</Label>
          <select id={id('timeline')} className="field" value={d.timeline} onChange={set('timeline')}>
            <option value="">Select timeline</option>
            {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <Label k="tier">Skill level</Label>
          <select id={id('tier')} className="field" value={d.tier} onChange={set('tier')}>
            <option value="">Select level</option>
            {tiers.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <Label k="roles">Job roles needed *</Label>
          <input id={id('roles')} className="field" placeholder="e.g. 10 masons, 5 electricians" value={d.roles} onChange={set('roles')} maxLength={500} />
        </div>
        {!compact && (
          <div className="md:col-span-2">
            <Label k="notes">Wages, accommodation and other requirements</Label>
            <textarea id={id('notes')} rows={3} className="field" value={d.notes} onChange={set('notes')} maxLength={2000} />
          </div>
        )}
        {/* Honeypot: hidden from people, filled by bots */}
        <div className="hidden" aria-hidden>
          <label htmlFor={id('website')}>Website</label>
          <input id={id('website')} tabIndex={-1} autoComplete="off" value={d.website} onChange={set('website')} />
        </div>
      </div>

      <button type="submit" disabled={busy} className="btn-cta mt-6 w-full md:w-auto">
        {busy ? 'Sending…' : advisory ? 'Request advisory' : 'Send my requirement'}
      </button>
      <p className="mt-3 text-xs text-muted-foreground">
        We aim to reply within one business day. Your details are used only to respond to this request. You can also email {COMPANY.email}.
      </p>
    </form>
  );
};

export default InquiryForm;
