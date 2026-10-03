import React, { useEffect, useState } from "react";
import { MapPin, Briefcase, Clock, DollarSign, Users, MoveRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

interface Vacancy {
  id: string;
  country: string;
  title: string;
  location: string;
  type: string;
  category: string;
  salary: string;
  positions: number;
  description: string;
  requirements: string[];
}

const COUNTRIES = ["all", "Romania", "Croatia", "Cyprus", "Canada", "USA", "Ireland", "Bulgaria"];

const Careers = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("job_vacancies")
        .select("id,country,title,location,type,category,salary,positions,description,requirements")
        .eq("active", true)
        .order("country");
      if (!error && data) setVacancies(data as Vacancy[]);
      setLoading(false);
    })();
  }, []);

  const filteredJobs = vacancies.filter((j) => {
    const matchesCountry = selectedCountry === "all" || j.country === selectedCountry;
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      !q ||
      j.title.toLowerCase().includes(q) ||
      j.location.toLowerCase().includes(q) ||
      j.category.toLowerCase().includes(q) ||
      j.description.toLowerCase().includes(q);
    return matchesCountry && matchesSearch;
  });

  return (
    <div className="pt-20">
      <section className="bg-psyco-black-light py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-psyco-green-DEFAULT/10 rounded-full blur-3xl top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in">Global Career Opportunities</h1>
            <p className="text-xl text-gray-300 mb-8 animate-fade-in animation-delay-100">
              Explore job opportunities across Romania, Croatia, Cyprus, Canada, USA, Ireland, and Bulgaria.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-200">
              <div className="flex items-center space-x-2 glassmorphism px-4 py-2 rounded-lg">
                <Briefcase className="h-5 w-5 text-psyco-green-DEFAULT" />
                <span className="text-white font-medium">{vacancies.length} Open Positions</span>
              </div>
              <div className="flex items-center space-x-2 glassmorphism px-4 py-2 rounded-lg">
                <MapPin className="h-5 w-5 text-psyco-green-DEFAULT" />
                <span className="text-white font-medium">7 Countries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 px-6 md:px-12 sticky top-20 z-40 glassmorphism">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <Input
              type="text"
              placeholder="Search by title, location, or skill..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-psyco-black-DEFAULT border-psyco-green-muted/50"
            />
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {COUNTRIES.map((country) => (
              <button
                key={country}
                onClick={() => setSelectedCountry(country)}
                className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                  selectedCountry === country
                    ? "bg-psyco-green-DEFAULT text-white"
                    : "bg-psyco-black-light text-gray-300 hover:bg-psyco-green-DEFAULT/20"
                }`}
              >
                {country === "all" ? "All Countries" : country}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" aria-busy="true" aria-label="Loading vacancies">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="glassmorphism p-6 space-y-4">
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <div className="flex gap-2 pt-2">
                    <Skeleton className="h-8 w-24" />
                    <Skeleton className="h-8 w-24" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredJobs.length === 0 ? (
            <p className="text-center text-gray-400">No vacancies match your search.</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredJobs.map((job, index) => (
                <div
                  key={job.id}
                  className="glassmorphism p-6 card-hover animate-fade-in"
                  style={{ animationDelay: `${index * 30}ms` }}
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
                    <div className="flex items-center space-x-2 text-gray-300"><MapPin className="h-4 w-4 text-psyco-green-DEFAULT" /><span>{job.location}</span></div>
                    <div className="flex items-center space-x-2 text-gray-300"><Clock className="h-4 w-4 text-psyco-green-DEFAULT" /><span>{job.type}</span></div>
                    <div className="flex items-center space-x-2 text-gray-300"><DollarSign className="h-4 w-4 text-psyco-green-DEFAULT" /><span>{job.salary}</span></div>
                    <div className="flex items-center space-x-2 text-gray-300"><Users className="h-4 w-4 text-psyco-green-DEFAULT" /><span>{job.positions} positions available</span></div>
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
          )}
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 bg-psyco-black-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="glassmorphism p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Start Your International Career?</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Join thousands of successful Nepali workers who have built amazing careers abroad with our support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking" className="bg-psyco-green-DEFAULT hover:bg-psyco-green-dark text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center btn-glow">
                Contact Us
                <MoveRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/services" className="bg-transparent border border-psyco-green-DEFAULT text-psyco-green-DEFAULT hover:bg-psyco-green-DEFAULT/10 font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center">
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
