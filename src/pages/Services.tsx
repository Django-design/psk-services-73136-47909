import React, { useEffect } from "react";
import { Briefcase, Users, HardHat, Scale, Plane, FileCheck, Headphones, Shield, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const mainServices = [
    {
      id: "skilled",
      icon: <Briefcase size={32} />,
      title: "Skilled Workers",
      description: "We provide highly qualified professionals across various specialized fields. Our skilled workforce includes IT professionals, healthcare staff, technicians, engineers, drivers, and hospitality experts trained to international standards.",
      image: "/lovable-uploads/708f9e32-840d-46a4-aaa4-75ad2689e16f.png",
      features: [
        "IT professionals and software engineers",
        "Healthcare staff and medical technicians",
        "Qualified engineers and technicians",
        "Professional drivers and operators",
        "Hospitality and service experts",
        "All certifications verified"
      ]
    },
    {
      id: "semi-skilled",
      icon: <HardHat size={32} />,
      title: "Semi-Skilled Workers",
      description: "Our semi-skilled workforce is trained and experienced in various operational roles. We supply factory workers, construction helpers, warehouse staff, and other semi-skilled personnel who are ready to contribute from day one.",
      image: "/lovable-uploads/becfc2e3-b59f-4f86-afca-b9f6fc7b7c14.png",
      features: [
        "Factory and production line workers",
        "Construction helpers and assistants",
        "Warehouse and logistics staff",
        "Machine operators",
        "Assembly line workers",
        "Quality control assistants"
      ]
    },
    {
      id: "unskilled",
      icon: <Users size={32} />,
      title: "Unskilled Workers",
      description: "We provide reliable unskilled laborers who are hardworking, disciplined, and eager to learn. Our workers are perfect for general labor, cleaning, agriculture, and other operational needs across various industries.",
      image: "/lovable-uploads/03e83f18-76a1-4349-a197-dbde03a93343.png",
      features: [
        "General laborers for various tasks",
        "Professional cleaning staff",
        "Agriculture and farm workers",
        "Loading and unloading personnel",
        "Maintenance support staff",
        "Background verified candidates"
      ]
    }
  ];

  const additionalServices = [
    {
      icon: <Scale size={24} />,
      title: "Legal & Visa Support",
      description: "In-house EU lawyers and former immigration officers ensure smooth visa processing."
    },
    {
      icon: <FileCheck size={24} />,
      title: "Documentation Services",
      description: "Complete handling of all recruitment documentation and legal compliance."
    },
    {
      icon: <Plane size={24} />,
      title: "Deployment Assistance",
      description: "End-to-end support from sourcing to deployment at your location."
    },
    {
      icon: <Headphones size={24} />,
      title: "24/7 Support",
      description: "Dedicated support team available round-the-clock for client needs."
    },
    {
      icon: <Shield size={24} />,
      title: "Background Verification",
      description: "Thorough screening and verification of all candidates."
    },
    {
      icon: <Briefcase size={24} />,
      title: "Training Programs",
      description: "Pre-deployment training to meet your specific industry requirements."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-psyco-black-light py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-psyco-green-DEFAULT/10 rounded-full blur-3xl top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in">Recruitment Services</h1>
            <p className="text-xl text-gray-300 mb-8 animate-fade-in animation-delay-100">
              Comprehensive manpower recruitment solutions for global industries. From skilled professionals to general laborers, we provide reliable Nepali workforce with complete legal support and deployment assistance.
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center bg-psyco-green-DEFAULT hover:bg-psyco-green-dark text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 btn-glow animate-fade-in animation-delay-200"
            >
              Start Recruitment
              <MoveRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-2">Workforce Categories</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Skilled, semi-skilled, and unskilled workers for every industry need
            </p>
          </div>
          
          {mainServices.map((service, index) => (
            <div 
              key={service.id}
              id={service.id}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 mb-20 last:mb-0 animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-full lg:w-1/2">
                <div className="glassmorphism p-1 rounded-2xl h-full">
                  <div className="relative w-full h-full overflow-hidden rounded-xl">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="object-cover w-full h-full aspect-video lg:aspect-auto transition-transform duration-10000 hover:scale-110"
                    />
                  </div>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <div className="text-psyco-green-DEFAULT mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                
                <div className="bg-psyco-black-light rounded-xl p-6">
                  <h4 className="text-lg font-medium text-white mb-4">What's Included:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="text-psyco-green-DEFAULT mt-1 mr-2">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.66675 10.1148L12.7947 3.98608L13.7381 4.92875L6.66675 12.0001L2.42675 7.76008L3.36941 6.81741L6.66675 10.1148Z" fill="currentColor" />
                          </svg>
                        </div>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Additional Services */}
      <section className="py-20 px-6 md:px-12 bg-psyco-black-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-2">Support Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive support throughout the recruitment and deployment process
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <div 
                key={index}
                className="glassmorphism p-6 card-hover animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="text-psyco-green-DEFAULT mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-medium text-white mb-2">{service.title}</h3>
                <p className="text-gray-300">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-psyco-green-DEFAULT/10 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="glassmorphism p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Build Your Workforce?</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Our team of experts is ready to help you find and deploy the perfect Nepali workforce for your organization. Over 1,000 successful placements last year.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="bg-psyco-green-DEFAULT hover:bg-psyco-green-dark text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center btn-glow"
              >
                Contact Us
                <MoveRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/references"
                className="bg-transparent border border-psyco-green-DEFAULT text-psyco-green-DEFAULT hover:bg-psyco-green-DEFAULT/10 font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center"
              >
                View Testimonials
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
