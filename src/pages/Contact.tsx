import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import InquiryForm from '@/components/InquiryForm';
import { COMPANY, whatsappLink } from '@/data/company';

const Contact = () => {
  const { hash } = useLocation();
  useSeo({
    title: 'Contact: Request Manpower or Book a Consultation',
    description: 'Send a manpower or demand inquiry to Best HR Solutions, a licensed Nepali recruitment company, or book a consultation call with our employer team.',
    path: '/contact',
  });
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  return (
    <>
      <section className="border-b border-border">
        <div className="wrap py-14">
          <p className="eyebrow mb-3">Contact</p>
          <h1 className="max-w-3xl text-4xl font-semibold md:text-5xl">Request manpower or book a consultation.</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">The form below reaches our employer team directly. For a conversation first, message us or book a call.</p>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 lg:grid-cols-12">
        <aside className="space-y-4 lg:col-span-4">
          <div className="panel flex gap-3 p-5"><Mail className="mt-0.5 h-5 w-5" aria-hidden /><div><p className="font-semibold">Email</p><a className="text-sm underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div></div>
          <div className="panel flex gap-3 p-5"><MessageCircle className="mt-0.5 h-5 w-5" aria-hidden /><div><p className="font-semibold">WhatsApp</p><a className="text-sm underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">{COMPANY.phoneDisplay}</a></div></div>
          <div className="panel flex gap-3 p-5"><MapPin className="mt-0.5 h-5 w-5" aria-hidden /><div><p className="font-semibold">Office</p><p className="text-sm">{COMPANY.address || COMPANY.city}</p><p className="mt-1 text-xs text-muted-foreground">DoFE Licence No. {COMPANY.licence}</p></div></div>
          <Link to="/booking" className="btn-line w-full">Book a consultation call</Link>
        </aside>
        <div id="request" className="scroll-mt-28 lg:col-span-8">
          <InquiryForm source="Contact page" title="Demand inquiry" intro="Roles, numbers, country and timeline. We confirm the corridor and reply with next steps." />
        </div>
      </section>
    </>
  );
};

export default Contact;
