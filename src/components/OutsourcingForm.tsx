import { useId, useState } from 'react';
import { z } from 'zod';
import { Check } from 'lucide-react';
import { toast } from 'sonner';
import { submitLead } from '@/lib/leads';
import { COMPANY, whatsappLink } from '@/data/company';
import { OUTSOURCING_INDUSTRY, outServices } from '@/data/outsourcing';

const clientCountries = ['Australia', 'New Zealand', 'United Kingdom', 'Ireland', 'Germany', 'Netherlands', 'Other European country', 'UAE / Gulf', 'Canada / USA', 'Nepal (local entity)', 'Other'];
const orgTypes = ['Accounting / bookkeeping firm', 'College / education provider', 'SME / company', 'Agency / e-commerce', 'Not-for-profit', 'Other'];
const teamSizes = ['1 accountant', '2–5 accountants', '6–15 accountants', '16+ accountants', 'Not sure yet'];
const starts = ['Within 1 month', '1–3 months', '3–6 months', 'Just exploring'];

const schema = z.object({
  company_name: z.string().trim().min(1, 'Please enter your organisation name').max(200),
  contact_name: z.string().trim().min(1, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid work email').max(255),
  phone: z.string().trim().max(40).optional(),
  software: z.string().trim().max(200).optional(),
  notes: z.string().trim().max(2000).optional(),
});

interface Props { source: string; defaultCountry?: string; title?: string; intro?: string; compact?: boolean }

const OutsourcingForm = ({ source, defaultCountry, title = 'Request an accounting or payroll team', intro, compact = false }: Props) => {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [d, setD] = useState({
    company_name: '', contact_name: '', email: '', phone: '', software: '', notes: '',
    country: defaultCountry && clientCountries.includes(defaultCountry) ? defaultCountry : '',
    org: '', service: '', team: '', start: '', website: '',
  });
  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setD((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (d.website) return; // honeypot
    const parsed = schema.safeParse(d);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    if (!d.country || !d.org || !d.service || !d.team || !d.start) { toast.error('Please complete country, organisation type, service, team size and start date'); return; }
    setBusy(true);
    const message = [
      'SERVICE: Accounting & payroll outsourcing',
      `Organisation type: ${d.org}`,
      `Main service: ${d.service}`,
      parsed.data.software ? `Systems: ${parsed.data.software}` : null,
      `Source: ${source}`,
      parsed.data.notes ? `Notes: ${parsed.data.notes}` : null,
    ].filter(Boolean).join('\n');
    const ok = await submitLead({
      company_name: parsed.data.company_name,
      contact_name: parsed.data.contact_name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      destination_country: d.country,
      industry: OUTSOURCING_INDUSTRY,
      headcount: d.team,
      timeline: d.start,
      skill_tier: 'Skilled',
      message,
    }, `New accounting outsourcing inquiry: ${d.country} – ${parsed.data.company_name} (${d.team})`);
    setBusy(false);
    if (!ok) { toast.error('We could not send your request. Please try again or message us on WhatsApp.'); return; }
    setDone(true);
  };

  if (done) {
    return (
      <div className="panel p-8 text-center" role="status">
        <Check className="mx-auto mb-3 h-10 w-10" style={{ color: 'hsl(var(--ok))' }} aria-hidden />
        <h3 className="text-2xl font-semibold">Request received</h3>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">Thank you. Our team will review your requirements and reply to {d.email}, normally within one business day, to scope a pilot.</p>
        <a className="btn-line mt-5" href={whatsappLink('Hello, I just submitted an accounting outsourcing request.')} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
      </div>
    );
  }

  const Lbl = ({ k, children }: { k: string; children: React.ReactNode }) => (
    <label htmlFor={id(k)} className="mb-1 block text-xs font-semibold text-foreground/80">{children}</label>
  );
  const sel = (k: keyof typeof d, label: string, opts: string[], ph: string) => (
    <div>
      <Lbl k={k}>{label}</Lbl>
      <select id={id(k)} className="field" value={d[k]} onChange={set(k)}>
        <option value="">{ph}</option>
        {opts.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <form onSubmit={submit} className="panel p-5 md:p-7" aria-labelledby={id('title')} noValidate>
      <h3 id={id('title')} className="text-2xl font-semibold">{title}</h3>
      {intro && <p className="mt-1 text-sm text-muted-foreground">{intro}</p>}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div><Lbl k="company">Organisation name *</Lbl><input id={id('company')} className="field" value={d.company_name} onChange={set('company_name')} maxLength={200} autoComplete="organization" /></div>
        <div><Lbl k="name">Your name *</Lbl><input id={id('name')} className="field" value={d.contact_name} onChange={set('contact_name')} maxLength={120} autoComplete="name" /></div>
        <div><Lbl k="email">Work email *</Lbl><input id={id('email')} type="email" className="field" value={d.email} onChange={set('email')} maxLength={255} autoComplete="email" /></div>
        <div><Lbl k="phone">Phone / WhatsApp</Lbl><input id={id('phone')} className="field" value={d.phone} onChange={set('phone')} maxLength={40} autoComplete="tel" /></div>
        {sel('country', 'Your country *', clientCountries, 'Select country')}
        {sel('org', 'Organisation type *', orgTypes, 'Select type')}
        {sel('service', 'Main service needed *', outServices.map((s) => s.name), 'Select service')}
        {sel('team', 'Team size *', teamSizes, 'Select size')}
        {sel('start', 'Start date *', starts, 'Select timing')}
        <div><Lbl k="software">Accounting / payroll software</Lbl><input id={id('software')} className="field" placeholder="e.g. Xero, MYOB, QuickBooks" value={d.software} onChange={set('software')} maxLength={200} /></div>
        {!compact && (
          <div className="md:col-span-2"><Lbl k="notes">Volumes, tasks and anything else</Lbl><textarea id={id('notes')} rows={3} className="field" value={d.notes} onChange={set('notes')} maxLength={2000} /></div>
        )}
        <div className="hidden" aria-hidden><label htmlFor={id('website')}>Website</label><input id={id('website')} tabIndex={-1} autoComplete="off" value={d.website} onChange={set('website')} /></div>
      </div>
      <button type="submit" disabled={busy} className="btn-cta mt-6 w-full md:w-auto">{busy ? 'Sending…' : 'Request a scoping call'}</button>
      <p className="mt-3 text-xs text-muted-foreground">We aim to reply within one business day. Your details are used only to respond. You can also email {COMPANY.email}.</p>
    </form>
  );
};

export default OutsourcingForm;
