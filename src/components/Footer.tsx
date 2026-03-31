import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Facebook, Instagram, Youtube } from 'lucide-react';
const Footer = () => {
  return <footer className="bg-black border-t border-green-500/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-green-500">
                Best HR Solutions
              </h2>
            </div>
            <p className="text-gray-300 max-w-md">Government-licensed recruitment agency (License No. 1190) connecting Nepali talent with global opportunities. Over 1,000 successful deployments annually across Europe, North America, and the Middle East.</p>
            <div className="flex space-x-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-medium mb-4 pb-2 border-b border-green-500/10">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <NavLink to="/" className="text-gray-300 hover:text-green-400 transition-colors">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" className="text-gray-300 hover:text-green-400 transition-colors">Recruitment Services</NavLink>
              </li>
              <li>
                <NavLink to="/careers" className="text-gray-300 hover:text-green-400 transition-colors">Careers</NavLink>
              </li>
              <li>
                <NavLink to="/blog" className="text-gray-300 hover:text-green-400 transition-colors">
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink to="/references" className="text-gray-300 hover:text-green-400 transition-colors">Clients &amp; Testimonials</NavLink>
              </li>
              <li>
                <NavLink to="/booking" className="text-gray-300 hover:text-green-400 transition-colors">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-medium mb-4 pb-2 border-b border-green-500/10">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-gray-300">
                <Mail size={16} className="text-green-500" />
                <span>admin@hrsolutions.com.np</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-300">
                <span className="text-green-500 mt-1">📞WhatsApp</span>
                <span>+9779743208282</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-300">
                <span className="text-green-500 mt-1">📍</span>
                <span>Kathmandu, Nepal</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-500/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Best HR Solutions Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-green-400 text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;
