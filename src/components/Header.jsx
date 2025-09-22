import React, { useState } from 'react';
import { Menu, X, Users, Briefcase } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 h-20 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  ">
        <div className="flex justify-between items-center py-4 ">
          {/* Logo */}
           <a href="#hero"><div className="flex items-center ">
            <div className="h-16 mb-2 flex items-center">
          <img
            src="https://res.cloudinary.com/dxux1pu6w/image/upload/v1754302721/nettms_fsscjx.png"
            alt="Nettms logo"
            className="h-full object-contain pb-4"
          />
        </div>
            {/* <span className="ml-3 mt-3 text-slate-600 font-medium hidden sm:block pb-4">
              Talent Solutions
            </span> */}
          </div></a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 pb-3">
            <a href="#services" className="text-slate-700 hover:text-blue-800 font-medium transition-colors">
              Our Services
            </a>
            <a href="#how-it-works" className="text-slate-700 hover:text-blue-800 font-medium transition-colors">
              How It Works
            </a>
            <a href="#talent" className="text-slate-700 hover:text-blue-800 font-medium transition-colors">
              Talent Pool
            </a>
            <a href="#testimonials" className="text-slate-700 hover:text-blue-800 font-medium transition-colors">
              Success Stories
            </a>
            <a href="#contact" className="text-slate-700 hover:text-blue-800 font-medium transition-colors">
              Contact
            </a>
          </nav>

          {/* CTA Buttons (Desktop) */}
          <div className="hidden md:flex items-center space-x-4 pb-4"> 
            <a href="#contact">
              <button className="flex items-center px-4  py-2 text-blue-800 border border-blue-800 rounded-lg hover:bg-blue-50 transition-colors ">
                <Briefcase className="w-4 h-4 mr-2" />
                Post Job
              </button>
            </a>
            <a href="#contact">
              <button className="flex items-center px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
                <Users className="w-4 h-4 mr-2" />
                Request Talent
              </button>
            </a>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white shadow-lg border-t z-40">
          <div className="flex flex-col p-6 space-y-4">
            <a href="#services" className="text-slate-700 hover:text-blue-800 font-medium">
              Our Services
            </a>
            <a href="#how-it-works" className="text-slate-700 hover:text-blue-800 font-medium">
              How It Works
            </a>
            <a href="#talent" className="text-slate-700 hover:text-blue-800 font-medium">
              Talent Pool
            </a>
            <a href="#testimonials" className="text-slate-700 hover:text-blue-800 font-medium">
              Success Stories
            </a>
            <a href="#contact" className="text-slate-700 hover:text-blue-800 font-medium">
              Contact
            </a>

            {/* Mobile CTA buttons */}
            <div className="flex flex-col space-y-3 pt-4">
              <a href="#contact">
                <button className="w-full flex items-center justify-center px-4 py-2 text-blue-800 border border-blue-800 rounded-lg hover:bg-blue-50">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Post Job
                </button>
              </a>
              <a href="#contact">
                <button className="w-full flex items-center justify-center px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
                  <Users className="w-4 h-4 mr-2" />
                  Request Talent
                </button>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
