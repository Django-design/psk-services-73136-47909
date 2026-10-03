import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Landmark, BadgeCheck } from 'lucide-react';

const badges = [
  { icon: Landmark, label: 'Govt. of Nepal Licensed', sub: 'License No. 1190' },
  { icon: ShieldCheck, label: 'Department of Foreign Employment', sub: 'Registered Agency' },
  { icon: BadgeCheck, label: 'Ethical Recruitment', sub: 'Transparent process' },
];

const kpis = [
  { value: 10000, suffix: '+', label: 'Candidates Deployed' },
  { value: 98, suffix: '%', label: 'Visa Clearance Rate' },
  { value: 20, suffix: '+', label: 'Partner Nations' },
];

const Counter = ({ to, suffix }: { to: number; suffix: string }) => {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1400, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref} className="tabular-nums">{n.toLocaleString()}{suffix}</span>;
};

const TrustBar = () => (
  <section className="border-y border-border bg-card/60 py-10 px-6 md:px-12" aria-label="Trust and compliance">
    <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-2 items-center">
      <div className="grid sm:grid-cols-3 gap-4">
        {badges.map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex items-start gap-3">
            <Icon className="h-6 w-6 text-primary shrink-0" />
            <div>
              <p className="text-sm font-semibold text-foreground leading-tight">{label}</p>
              <p className="text-xs text-muted-foreground">{sub}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4 text-center lg:border-l lg:border-border">
        {kpis.map((k) => (
          <div key={k.label}>
            <p className="text-2xl md:text-4xl font-extrabold text-primary"><Counter to={k.value} suffix={k.suffix} /></p>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">{k.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustBar;
