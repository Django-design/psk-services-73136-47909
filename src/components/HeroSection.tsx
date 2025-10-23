import React, { useEffect, useRef } from 'react';
import { MoveRight, Sparkles, Settings, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
const HeroSection = () => {
  const backgroundRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!backgroundRef.current) return;
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      backgroundRef.current.style.transform = `translate(${x * -15}px, ${y * -15}px)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  return <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Elements */}
      <div ref={backgroundRef} className="absolute inset-0 z-0 transition-transform duration-500 ease-out" style={{
      willChange: 'transform'
    }}>
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-green-400/5 rounded-full blur-3xl"></div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-20 hidden lg:block opacity-20">
        <Settings className="h-10 w-10 text-green-500/40 animate-float" />
      </div>
      <div className="absolute bottom-1/3 right-24 hidden lg:block opacity-20">
        <Briefcase className="h-10 w-10 text-green-500/40" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="max-w-4xl w-full">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-green-500/20 text-green-400 rounded-full px-4 py-2 text-xs sm:text-sm font-medium inline-flex items-center">
                <Sparkles className="h-3.5 w-3.5 mr-2" />
                Global Manpower Recruitment
              </div>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-glow mb-6 px-2">
              Connecting Nepali <span className="text-green-500">Talent</span><br className="hidden sm:block" /> with Global Opportunities
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 px-4 max-w-3xl mx-auto leading-relaxed">
              Government-licensed recruitment agency (License No. 1190, Nepal) providing skilled, semi-skilled, and unskilled manpower to global markets. From construction and hospitality to healthcare and IT — we deliver reliable workforce solutions worldwide.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
              <Link to="/booking" className="bg-green-500 hover:bg-green-700 text-white font-medium py-3 px-6 sm:px-8 rounded-lg transition-all duration-300 flex items-center justify-center btn-glow text-sm sm:text-base">
                Contact Us
                <MoveRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
              <Link to="/services" className="bg-transparent border border-green-500 text-green-500 hover:bg-green-500/10 font-medium py-3 px-6 sm:px-8 rounded-lg transition-all duration-300 flex items-center justify-center text-sm sm:text-base">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default HeroSection;