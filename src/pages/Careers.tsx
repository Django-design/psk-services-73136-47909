import React, { useEffect, useState } from "react";
import { MapPin, Briefcase, Clock, DollarSign, Users, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

const Careers = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>("all");

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const jobVacancies = [
    // Romania
    {
      id: 1,
      country: "Romania",
      title: "Construction Workers",
      location: "Bucharest, Romania",
      type: "Full-time",
      category: "Semi-Skilled",
      salary: "€1,200 - €1,800/month",
      positions: 25,
      description: "Experienced construction workers needed for residential and commercial building projects.",
      requirements: ["Construction experience", "Physical fitness", "Team player", "Safety awareness"]
    },
    {
      id: 2,
      country: "Romania",
      title: "Factory Workers",
      location: "Cluj-Napoca, Romania",
      type: "Full-time",
      category: "Semi-Skilled",
      salary: "€1,000 - €1,400/month",
      positions: 40,
      description: "Factory workers for automotive parts manufacturing facility.",
      requirements: ["Manufacturing experience preferred", "Attention to detail", "Shift work flexibility", "Quality focus"]
    },
    {
      id: 3,
      country: "Romania",
      title: "Warehouse Staff",
      location: "Timișoara, Romania",
      type: "Full-time",
      category: "Unskilled",
      salary: "€900 - €1,200/month",
      positions: 30,
      description: "Warehouse personnel for logistics and distribution center operations.",
      requirements: ["Physical stamina", "Basic organizational skills", "Punctuality", "Team collaboration"]
    },
    // Croatia
    {
      id: 4,
      country: "Croatia",
      title: "Hotel Staff",
      location: "Dubrovnik, Croatia",
      type: "Seasonal",
      category: "Semi-Skilled",
      salary: "€1,100 - €1,600/month",
      positions: 20,
      description: "Hotel and hospitality staff for luxury resort operations during tourist season.",
      requirements: ["Hospitality experience", "Customer service skills", "English proficiency", "Professional attitude"]
    },
    {
      id: 5,
      country: "Croatia",
      title: "Restaurant Workers",
      location: "Zagreb, Croatia",
      type: "Full-time",
      category: "Skilled",
      salary: "€1,300 - €1,900/month",
      positions: 15,
      description: "Skilled restaurant staff including chefs, cooks, and kitchen assistants.",
      requirements: ["Culinary skills", "Food safety knowledge", "Experience in commercial kitchen", "Team coordination"]
    },
    {
      id: 6,
      country: "Croatia",
      title: "Cleaners",
      location: "Split, Croatia",
      type: "Part-time",
      category: "Unskilled",
      salary: "€800 - €1,100/month",
      positions: 18,
      description: "Cleaning staff for hotels and commercial buildings.",
      requirements: ["Attention to detail", "Reliability", "Physical fitness", "Time management"]
    },
    // Cyprus
    {
      id: 7,
      country: "Cyprus",
      title: "Healthcare Assistants",
      location: "Nicosia, Cyprus",
      type: "Full-time",
      category: "Skilled",
      salary: "€1,400 - €2,000/month",
      positions: 12,
      description: "Healthcare assistants for private clinics and elderly care facilities.",
      requirements: ["Healthcare certification", "Patient care experience", "Compassionate nature", "English fluency"]
    },
    {
      id: 8,
      country: "Cyprus",
      title: "Agriculture Workers",
      location: "Limassol, Cyprus",
      type: "Seasonal",
      category: "Unskilled",
      salary: "€900 - €1,300/month",
      positions: 35,
      description: "Agricultural workers for fruit harvesting and farm operations.",
      requirements: ["Physical endurance", "Outdoor work capability", "Flexibility", "Team work"]
    },
    {
      id: 9,
      country: "Cyprus",
      title: "Drivers",
      location: "Larnaca, Cyprus",
      type: "Full-time",
      category: "Skilled",
      salary: "€1,500 - €2,100/month",
      positions: 10,
      description: "Professional drivers for logistics and transportation services.",
      requirements: ["Valid driving license", "Clean driving record", "Navigation skills", "Customer service"]
    },
    // Canada
    {
      id: 10,
      country: "Canada",
      title: "IT Support Technicians",
      location: "Toronto, Canada",
      type: "Full-time",
      category: "Skilled",
      salary: "CAD $45,000 - $65,000/year",
      positions: 8,
      description: "IT support technicians for corporate technology infrastructure.",
      requirements: ["IT certification", "Technical troubleshooting", "Customer support experience", "English proficiency"]
    },
    {
      id: 11,
      country: "Canada",
      title: "Construction Laborers",
      location: "Vancouver, Canada",
      type: "Full-time",
      category: "Semi-Skilled",
      salary: "CAD $35,000 - $50,000/year",
      positions: 22,
      description: "Construction laborers for residential development projects.",
      requirements: ["Construction experience", "Safety training", "Physical fitness", "Reliability"]
    },
    {
      id: 12,
      country: "Canada",
      title: "Warehouse Supervisors",
      location: "Calgary, Canada",
      type: "Full-time",
      category: "Skilled",
      salary: "CAD $50,000 - $70,000/year",
      positions: 6,
      description: "Experienced warehouse supervisors for distribution operations.",
      requirements: ["Supervisory experience", "Inventory management", "Leadership skills", "Logistics knowledge"]
    },
    // USA
    {
      id: 13,
      country: "USA",
      title: "Software Engineers",
      location: "San Francisco, USA",
      type: "Full-time",
      category: "Skilled",
      salary: "$90,000 - $140,000/year",
      positions: 5,
      description: "Software engineers for tech startup development teams.",
      requirements: ["Bachelor's degree in CS", "Programming expertise", "Agile experience", "Problem-solving skills"]
    },
    {
      id: 14,
      country: "USA",
      title: "Nurses",
      location: "New York, USA",
      type: "Full-time",
      category: "Skilled",
      salary: "$70,000 - $95,000/year",
      positions: 15,
      description: "Registered nurses for hospitals and healthcare facilities.",
      requirements: ["Nursing degree", "RN license", "Clinical experience", "Patient care skills"]
    },
    {
      id: 15,
      country: "USA",
      title: "Manufacturing Operators",
      location: "Chicago, USA",
      type: "Full-time",
      category: "Semi-Skilled",
      salary: "$35,000 - $50,000/year",
      positions: 28,
      description: "Manufacturing machine operators for production facilities.",
      requirements: ["Manufacturing experience", "Machine operation", "Safety compliance", "Quality focus"]
    },
    // Ireland
    {
      id: 16,
      country: "Ireland",
      title: "Senior QA Analyst",
      location: "Dublin, Ireland",
      type: "Full-time",
      category: "Skilled",
      salary: "€50,000 - €70,000/year",
      positions: 8,
      description: "Senior QA Analyst for software testing and quality assurance in tech companies.",
      requirements: ["QA certification", "Test automation experience", "Agile methodology", "Attention to detail"]
    },
    {
      id: 17,
      country: "Ireland",
      title: "Registered Nurses",
      location: "Cork, Ireland",
      type: "Full-time",
      category: "Skilled",
      salary: "€35,000 - €50,000/year",
      positions: 20,
      description: "Registered nurses for hospitals and healthcare facilities across Ireland.",
      requirements: ["Nursing degree", "NMBI registration", "Clinical experience", "Compassionate care"]
    },
    {
      id: 18,
      country: "Ireland",
      title: "Dental Assistants",
      location: "Galway, Ireland",
      type: "Full-time",
      category: "Skilled",
      salary: "€28,000 - €38,000/year",
      positions: 12,
      description: "Dental assistants for private dental clinics and healthcare centers.",
      requirements: ["Dental assistant certification", "Patient care skills", "Sterilization knowledge", "Professional manner"]
    }
  ];

  const countries = ["all", "Romania", "Croatia", "Cyprus", "Canada", "USA", "Ireland"];

  const filteredJobs = selectedCountry === "all" 
    ? jobVacancies 
    : jobVacancies.filter(job => job.country === selectedCountry);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-psyco-black-light py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-psyco-green-DEFAULT/10 rounded-full blur-3xl top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in">Global Career Opportunities</h1>
            <p className="text-xl text-gray-300 mb-8 animate-fade-in animation-delay-100">
              Explore exciting job opportunities across Romania, Croatia, Cyprus, Canada, USA, and Ireland. Start your international career journey with Best HR Solutions.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-200">
              <div className="flex items-center space-x-2 glassmorphism px-4 py-2 rounded-lg">
                <Briefcase className="h-5 w-5 text-psyco-green-DEFAULT" />
                <span className="text-white font-medium">{jobVacancies.length}+ Open Positions</span>
              </div>
              <div className="flex items-center space-x-2 glassmorphism px-4 py-2 rounded-lg">
                <MapPin className="h-5 w-5 text-psyco-green-DEFAULT" />
                <span className="text-white font-medium">6 Countries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Country Filter */}
      <section className="py-12 px-6 md:px-12 sticky top-20 z-40 glassmorphism">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {countries.map((country) => (
              <button
                key={country}
                onClick={() => setSelectedCountry(country)}
                className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                  selectedCountry === country
                    ? 'bg-psyco-green-DEFAULT text-white'
                    : 'bg-psyco-black-light text-gray-300 hover:bg-psyco-green-DEFAULT/20'
                }`}
              >
                {country === "all" ? "All Countries" : country}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredJobs.map((job, index) => (
              <div
                key={job.id}
                className="glassmorphism p-6 card-hover animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="bg-psyco-green-DEFAULT/20 text-psyco-green-DEFAULT px-3 py-1 rounded-full text-sm font-medium">
                        {job.country}
                      </span>
                      <span className="bg-psyco-black-light text-gray-300 px-3 py-1 rounded-full text-sm">
                        {job.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-2">{job.title}</h3>
                  </div>
                </div>

                <p className="text-gray-300 mb-4">{job.description}</p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2 text-gray-300">
                    <MapPin className="h-4 w-4 text-psyco-green-DEFAULT" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-300">
                    <Clock className="h-4 w-4 text-psyco-green-DEFAULT" />
                    <span>{job.type}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-300">
                    <DollarSign className="h-4 w-4 text-psyco-green-DEFAULT" />
                    <span>{job.salary}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-300">
                    <Users className="h-4 w-4 text-psyco-green-DEFAULT" />
                    <span>{job.positions} positions available</span>
                  </div>
                </div>

                <div className="bg-psyco-black-light rounded-lg p-4 mb-4">
                  <h4 className="text-sm font-medium text-white mb-2">Requirements:</h4>
                  <ul className="space-y-1">
                    {job.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-300">
                        <span className="text-psyco-green-DEFAULT mr-2">•</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center w-full bg-psyco-green-DEFAULT hover:bg-psyco-green-dark text-white font-medium py-3 px-6 rounded-lg transition-all duration-300"
                >
                  Apply Now
                  <MoveRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 bg-psyco-black-light relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-psyco-green-DEFAULT/10 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="glassmorphism p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Start Your International Career?</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Join thousands of successful Nepali workers who have built amazing careers abroad with our support. Complete visa assistance, legal support, and deployment services included.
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
                to="/services"
                className="bg-transparent border border-psyco-green-DEFAULT text-psyco-green-DEFAULT hover:bg-psyco-green-DEFAULT/10 font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
