
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isCandidate = location.pathname.startsWith('/careers');
  const navLinks = isCandidate
    ? [
        { name: 'Vacancies', path: '/careers' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/booking' },
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'Recruitment Services', path: '/services' },
        { name: 'Hire for Romania', path: '/hire-for-romania' },
        { name: 'Clients & Testimonials', path: '/references' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/booking' },
      ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12',
        scrolled ? 'glassmorphism bg-opacity-80' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-end gap-1 mb-2 text-xs">
        <NavLink to="/" end className={({ isActive }) => cn('px-3 py-1 rounded-full transition-colors', isActive || location.pathname.startsWith('/hire-for') || location.pathname === '/services' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')}>
          For International Employers
        </NavLink>
        <NavLink to="/careers" className={({ isActive }) => cn('px-3 py-1 rounded-full transition-colors', isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')}>
          For Job Seekers
        </NavLink>
      </div>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <NavLink to="/" className="flex items-center">
          <h1 className="text-white text-xl md:text-2xl font-bold tracking-wide hover:text-green-400 transition-colors">
            Best HR Solutions Pvt. Ltd.
          </h1>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'text-white hover:text-green-400 transition-colors duration-300 link-hover text-sm font-medium tracking-wide',
                  isActive && 'text-green-500 after:w-full'
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Navigation Toggle */}
        <button
          className="md:hidden text-white hover:text-green-400 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 glassmorphism pt-24 px-8 transition-all duration-300 ease-in-out transform md:hidden',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex flex-col space-y-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'text-white hover:text-green-400 py-2 text-xl transition-colors duration-300',
                  isActive && 'text-green-500'
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
