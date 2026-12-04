import { Link } from 'react-router-dom';
import { useSeo } from '@/hooks/useSeo';
import { staticSeo } from '@/data/seoRoutes';
import OutsourcingForm from '@/components/OutsourcingForm';
import { PostCard } from '@/components/siteParts';
import { blogPosts } from '@/data/blogPosts';

const cycle = [
  ['Inputs', 'You send attendance, leave, new joiners, leavers and changes by an agreed cut-off date.'],
  ['Calculation', 'We calculate gross pay, tax deducted at source, employee and employer fund contributions and net pay.'],
  ['Approval', 'You review the payroll summary and approve before any payment file is released.'],
  ['Outputs', 'Payslips, bank payment file, payroll journal and statutory schedules prepared for filing.'],
  ['Reconciliation', 'Payroll is reconciled to the ledger each month, and records are kept for audit.'],
];

const PayrollNepal = () => {
  useSeo(staticSeo['/payroll-nepal']);
  const posts = blogPosts.filter((p) => p.slug.includes('payroll')).slice(0, 2);
  return (
    <>
      <section className="border-b border-border">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-4">Payroll in Nepal</p>
            <h1 className="text-4xl font-semibold md:text-5xl">Accurate, on-time payroll for your team in Nepal.</h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              We prepare monthly payroll, payslips and statutory schedules for companies employing staff in Nepal, including foreign-owned branches and subsidiaries, with your approval at every step.
            </p>
            <p className="mt-4 max-w-xl text-sm text-muted-foreground">We work alongside your Nepali auditor or tax adviser and do not replace licensed advice. Rates and filing rules change; we confirm current requirements for each client.</p>
            <a href="#request" className="btn-cta mt-8">Request a payroll proposal</a>
          </div>
          <div className="lg:col-span-6" id="request"><OutsourcingForm source="Payroll Nepal page" defaultCountry="Nepal (local entity)" compact title="Request a payroll proposal" /></div>
        </div>
      </section>

      <section className="wrap py-16">
        <h2 className="text-3xl font-semibold">A typical monthly cycle</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-5">
          {cycle.map(([t, d], i) => (
            <li key={t} className="panel p-5"><span className="text-xs font-semibold text-muted-foreground">Step {i + 1}</span><h3 className="mt-1 text-lg font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="border-y border-border bg-muted/40 py-14">
        <div className="wrap grid gap-8 md:grid-cols-3">
          {[['Foreign-owned entities', 'Branches, subsidiaries and liaison offices that need local payroll set up and run correctly.'], ['Nepali SMEs', 'Growing companies without in-house payroll skills or capacity.'], ['Remote-team employers', 'Overseas companies employing Nepali staff through a local structure, who need reliable monthly processing.']].map(([t, d]) => (
            <div key={t}><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap py-14">
        <h2 className="text-2xl font-semibold">Also from our accounting team</h2>
        <p className="mt-2 text-muted-foreground">Overseas firm or college? See <Link className="underline" to="/accounting-outsourcing">remote accounting from Nepal</Link>.</p>
        {posts.length > 0 && <div className="mt-6 grid gap-5 md:grid-cols-2">{posts.map((p) => <PostCard key={p.slug} p={p} />)}</div>}
      </section>
    </>
  );
};

export default PayrollNepal;
