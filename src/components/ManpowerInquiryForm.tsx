import React, { useState } from 'react';
import { z } from 'zod';
import { HardHat, Stethoscope, Hotel, Factory, Monitor, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const industries = [
  { id: 'Construction', icon: HardHat },
  { id: 'Healthcare', icon: Stethoscope },
  { id: 'Hospitality', icon: Hotel },
  { id: 'Manufacturing', icon: Factory },
  { id: 'IT', icon: Monitor },
];
const tiers = ['Skilled', 'Semi-Skilled', 'Unskilled'];
const headcounts = ['1–10', '11–50', '51–200', '200+'];
const timelines = ['Within 1 month', '1–3 months', '3–6 months', '6+ months'];
const destinations = ['Romania', 'Croatia', 'Cyprus', 'Bulgaria', 'Ireland', 'UAE', 'Qatar', 'Saudi Arabia', 'Canada', 'USA', 'Other'];

const contactSchema = z.object({
  company_name: z.string().trim().min(1, 'Company name is required').max(200),
  contact_name: z.string().trim().min(1, 'Your name is required').max(120),
  email: z.string().trim().email('Enter a valid email').max(255),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().max(2000).optional(),
});

const steps = ['Industry', 'Workforce', 'Deployment', 'Contact'];

const Chip = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button type="button" onClick={onClick}
    className={cn('rounded-lg border px-4 py-3 text-sm font-medium transition-colors text-left',
      active ? 'border-primary bg-primary/15 text-foreground' : 'border-border text-muted-foreground hover:border-primary/50')}>
    {children}
  </button>
);

const ManpowerInquiryForm = () => {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [d, setD] = useState({ industry: '', skill_tier: '', headcount: '', timeline: '', destination_country: '',
    company_name: '', contact_name: '', email: '', phone: '', message: '' });
  const set = (k: keyof typeof d, v: string) => setD((p) => ({ ...p, [k]: v }));

  const canNext = [!!d.industry, !!d.skill_tier && !!d.headcount, !!d.timeline && !!d.destination_country, true][step];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(d);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setSubmitting(true);
    const { error } = await supabase.from('manpower_inquiries').insert({
      industry: d.industry, skill_tier: d.skill_tier, headcount: d.headcount, timeline: d.timeline,
      destination_country: d.destination_country, ...parsed.data,
      phone: parsed.data.phone || null, message: parsed.data.message || null,
    } as any);
    setSubmitting(false);
    if (error) { toast.error('Could not send your request. Please try again.'); return; }
    setDone(true);
  };

  if (done) return (
    <div className="glassmorphism p-10 text-center">
      <Check className="mx-auto h-12 w-12 text-primary mb-4" />
      <h3 className="text-2xl font-bold text-foreground mb-2">Request received</h3>
      <p className="text-muted-foreground">Our team will review your {d.headcount} {d.skill_tier.toLowerCase()} {d.industry} requirement for {d.destination_country} and get back to you with a quote.</p>
    </div>
  );

  return (
    <form onSubmit={submit} className="glassmorphism p-6 md:p-10">
      <ol className="flex items-center gap-2 mb-8" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className="flex-1">
            <div className={cn('h-1.5 rounded-full', i <= step ? 'bg-primary' : 'bg-muted')} />
            <p className={cn('mt-2 text-xs', i === step ? 'text-foreground font-semibold' : 'text-muted-foreground')}>{i + 1}. {s}</p>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div>
          <h3 className="text-xl font-bold text-foreground mb-4">Which industry are you hiring for?</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {industries.map(({ id, icon: Icon }) => (
              <Chip key={id} active={d.industry === id} onClick={() => set('industry', id)}>
                <Icon className="h-5 w-5 mb-2 text-primary" />{id}
              </Chip>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Skill level</h3>
            <div className="grid grid-cols-3 gap-3">{tiers.map((t) => <Chip key={t} active={d.skill_tier === t} onClick={() => set('skill_tier', t)}>{t}</Chip>)}</div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">How many workers?</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{headcounts.map((h) => <Chip key={h} active={d.headcount === h} onClick={() => set('headcount', h)}>{h}</Chip>)}</div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">When do you need them?</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{timelines.map((t) => <Chip key={t} active={d.timeline === t} onClick={() => set('timeline', t)}>{t}</Chip>)}</div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Destination country</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{destinations.map((c) => <Chip key={c} active={d.destination_country === c} onClick={() => set('destination_country', c)}>{c}</Chip>)}</div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="grid md:grid-cols-2 gap-4">
          <h3 className="md:col-span-2 text-xl font-bold text-foreground">Where should we send your quote?</h3>
          <Input placeholder="Company name *" value={d.company_name} onChange={(e) => set('company_name', e.target.value)} maxLength={200} />
          <Input placeholder="Your name *" value={d.contact_name} onChange={(e) => set('contact_name', e.target.value)} maxLength={120} />
          <Input type="email" placeholder="Work email *" value={d.email} onChange={(e) => set('email', e.target.value)} maxLength={255} />
          <Input placeholder="Phone / WhatsApp" value={d.phone} onChange={(e) => set('phone', e.target.value)} maxLength={40} />
          <Textarea className="md:col-span-2" placeholder="Job roles, salary range, other requirements" value={d.message} onChange={(e) => set('message', e.target.value)} maxLength={2000} />
        </div>
      )}

      <div className="flex justify-between mt-8">
        <Button type="button" variant="ghost" disabled={step === 0} onClick={() => setStep((s) => s - 1)}><ArrowLeft className="h-4 w-4 mr-1" />Back</Button>
        {step < 3 ? (
          <Button type="button" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>Next<ArrowRight className="h-4 w-4 ml-1" /></Button>
        ) : (
          <Button type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Get My Quote'}</Button>
        )}
      </div>
    </form>
  );
};

export default ManpowerInquiryForm;
