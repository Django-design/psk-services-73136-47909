import React, { useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import TrustBar from "@/components/TrustBar";
import ManpowerInquiryForm from "@/components/ManpowerInquiryForm";
import { hireCountries } from "@/data/hireCountries";
import { Link } from "react-router-dom";
import { Users, Briefcase, HardHat, Building2, MoveRight, Stethoscope, Wrench, Hotel } from "lucide-react";
const Index = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const featuredServices = [{
    title: "Skilled Workers",
    description: "IT professionals, healthcare staff, technicians, engineers, drivers, hospitality experts, and more for specialized roles.",
    icon: <Briefcase size={24} />,
    imageSrc: "/lovable-uploads/healthcare-workers-hero.jpg",
    link: "/services#skilled"
  }, {
    title: "Semi-Skilled Workers",
    description: "Factory workers, construction helpers, warehouse staff, and other semi-skilled personnel for various industries.",
    icon: <Wrench size={24} />,
    imageSrc: "/lovable-uploads/construction-workers-hero.jpg",
    link: "/services#semi-skilled"
  }, {
    title: "Unskilled Workers",
    description: "General laborers, cleaners, agriculture workers, and other unskilled workforce for diverse operational needs.",
    icon: <Users size={24} />,
    imageSrc: "/lovable-uploads/hospitality-workers-hero.jpg",
    link: "/services#unskilled"
  }];
  return <div>
      <HeroSection />
      <TrustBar />

      <section id="request-manpower" className="py-20 px-6 md:px-12 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-2">Manpower Requirement Calculator</h2>
            <p className="text-muted-foreground">Tell us what you need in four quick steps and get a tailored quote.</p>
          </div>
          <ManpowerInquiryForm />
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {hireCountries.map((c) => (
              <Link key={c.slug} to={`/hire-for-${c.slug}`} className="text-sm border border-border rounded-full px-4 py-1.5 text-muted-foreground hover:text-foreground hover:border-primary">
                Hire for {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Our Services</h2>
              <p className="text-gray-400 max-w-2xl">Comprehensive manpower recruitment and deployment solutions for global industries</p>
            </div>
            <Link to="/services" className="mt-4 sm:mt-0 flex items-center text-psyco-green-DEFAULT hover:text-psyco-green-light transition-colors">
              View all services
              <MoveRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => <ServiceCard key={index} {...service} className="animate-fade-in" style={{
            animationDelay: `${index * 100}ms`
          }} />)}
          </div>
        </div>
      </section>
      
      {/* Event Types Section */}
      <section className="py-20 px-6 md:px-12 bg-psyco-black-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-2">Perfect for Every Industry</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We provide customized manpower recruitment solutions for a wide range of global sectors.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[{
            name: "Construction",
            icon: <HardHat size={32} />
          }, {
            name: "Healthcare",
            icon: <Stethoscope size={32} />
          }, {
            name: "Hospitality",
            icon: <Hotel size={32} />
          }, {
            name: "Manufacturing",
            icon: <Building2 size={32} />
          }].map((event, index) => <div key={index} className="glassmorphism flex flex-col items-center justify-center py-8 px-4 text-center card-hover animate-fade-in" style={{
            animationDelay: `${index * 100}ms`
          }}>
                <div className="text-psyco-green-DEFAULT mb-4">
                  {event.icon}
                </div>
                <h3 className="text-lg font-medium text-white">{event.name}</h3>
              </div>)}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/booking" className="inline-flex items-center bg-psyco-green-DEFAULT hover:bg-psyco-green-dark text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 btn-glow">
              Start Recruitment
              <MoveRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 bg-psyco-black-light relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-psyco-green-DEFAULT/10 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Recruit from Nepal?</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">Let’s work together to connect your organization with reliable and skilled Nepali workers. Contact us today to begin your recruitment process.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking" className="bg-psyco-green-DEFAULT hover:bg-psyco-green-dark text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center btn-glow">
                Contact Us
                <MoveRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/services" className="bg-transparent border border-psyco-green-DEFAULT text-psyco-green-DEFAULT hover:bg-psyco-green-DEFAULT/10 font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center">
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>;
};
export default Index;