import { Link } from 'react-router-dom';
import { useSeo, organizationLd } from '@/hooks/useSeo';
import { COMPANY } from '@/data/company';
import { CtaBand } from '@/components/siteParts';

const principles = [
  ['Lawful channels only', 'We recruit only through corridors the Government of Nepal permits and through the Department of Foreign Employment’s approval process. If a corridor is closed, as Iraq is for new workers, we say so and do not work around it.'],
  ['Transparent terms', 'Wages, accommodation, who pays which cost and contract length are written down before commitment, for the employer and the worker alike.'],
  ['Evidence over claims', 'Skills are tested, documents are checked, and you see the results before selecting anyone.'],
  ['No guarantees we do not control', 'Permits and visas are government decisions. We prepare accurate files and keep you informed, and we never promise an approval or a date.'],
];

const About = () => {
  useSeo({
    title: 'About Best HR Solutions Pvt. Ltd.',
    description: 'Best HR Solutions is a Kathmandu-based, government-licensed overseas recruitment company supplying trade-tested Nepali workers to employers in the Gulf, Middle East and Europe.',
    path: '/about',
    jsonLd: organizationLd,
  });
  return (
    <>
      <section className="border-b border-border">
        <div className="wrap py-14">
          <p className="eyebrow mb-3">About us</p>
          <h1 className="max-w-3xl text-4xl font-semibold md:text-5xl">A Nepal-based recruitment partner built on compliance and clarity.</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {COMPANY.name} is a licensed overseas recruitment and workforce-solutions company in {COMPANY.city}. We connect international employers with vetted Nepali workers across construction, hospitality, logistics, manufacturing, healthcare, facility services and agriculture.
          </p>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold">Company details</h2>
          <dl className="panel mt-5 divide-y divide-border text-sm">
            {[
              ['Company', COMPANY.name],
              ['Licence', `Government of Nepal foreign-employment licence No. ${COMPANY.licence}`],
              ...(COMPANY.registrationNo ? [['Registration', COMPANY.registrationNo]] : []),
              ['Office', COMPANY.address || COMPANY.city],
              ['Email', COMPANY.email],
              ['WhatsApp', COMPANY.phoneDisplay],
            ].map(([k, v]) => <div key={k} className="flex gap-4 p-4"><dt className="w-28 shrink-0 font-semibold">{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
        <div>
          <h2 className="text-3xl font-semibold">How we work</h2>
          <div className="mt-5 space-y-5">
            {principles.map(([t, d]) => <div key={t}><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="wrap pb-16">
        <p className="text-sm text-muted-foreground">
          Looking for work abroad instead? See current vacancies on our <Link className="underline" to="/careers">job seekers page</Link>.
        </p>
      </section>
      <CtaBand title="Talk to our employer team" text="We will confirm which corridor fits and what your file needs." />
    </>
  );
};

export default About;
