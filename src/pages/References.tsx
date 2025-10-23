
import React, { useEffect } from "react";
import { Link } from "react-router-dom";

const References = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      {/* Featured Project */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-2">Client Success Stories</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Trusted partnerships across Europe, Southeast Asia, and the Middle East
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glassmorphism p-1 h-full animate-fade-in">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80"
                  alt="Construction Project Europe"
                  className="object-cover h-full w-full transition-transform duration-10000 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-psyco-black-DEFAULT to-transparent flex flex-col justify-end p-6">
                  <div className="bg-psyco-green-DEFAULT inline-block px-3 py-1 text-xs font-medium text-white rounded-full mb-2 self-start">
                    Construction
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">Major Construction Project - Europe</h3>
                  <p className="text-gray-300 mb-4">Deployed 150+ skilled and semi-skilled workers for a large-scale infrastructure project, with seamless visa processing and on-site support.</p>
                </div>
              </div>
            </div>
            
            <div className="glassmorphism p-1 h-full animate-fade-in animation-delay-100">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80"
                  alt="Healthcare Staffing"
                  className="object-cover h-full w-full transition-transform duration-10000 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-psyco-black-DEFAULT to-transparent flex flex-col justify-end p-6">
                  <div className="bg-psyco-green-DEFAULT inline-block px-3 py-1 text-xs font-medium text-white rounded-full mb-2 self-start">
                    Healthcare
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">Healthcare Facility - Middle East</h3>
                  <p className="text-gray-300 mb-4">Provided qualified healthcare professionals and support staff for a premium medical facility, ensuring all certifications met international standards.</p>
                </div>
              </div>
            </div>

            <div className="glassmorphism p-1 h-full animate-fade-in animation-delay-200">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80"
                  alt="IT Professionals"
                  className="object-cover h-full w-full transition-transform duration-10000 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-psyco-black-DEFAULT to-transparent flex flex-col justify-end p-6">
                  <div className="bg-psyco-green-DEFAULT inline-block px-3 py-1 text-xs font-medium text-white rounded-full mb-2 self-start">
                    Technology
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">IT Team Augmentation - Southeast Asia</h3>
                  <p className="text-gray-300 mb-4">Recruited and deployed skilled IT professionals for a growing tech company, with complete documentation and deployment support.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default References;
