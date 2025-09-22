import React from 'react';
import { Linkedin, Instagram, Mail, Phone, MapPin, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              {/* <div className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-xl">
                NETTMS
              </div> */}
               <img src="https://res.cloudinary.com/dxux1pu6w/image/upload/v1754302721/nettms_fsscjx.png" alt=""  className='w-20 bg-white rounded-lg'/>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Your trusted partner for hiring pre-trained, job-ready developers. 
              We bridge the gap between companies and exceptional tech talent.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/company/nettms-urban-habitat/" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-400 transition-colors">
                <Linkedin className="w-5 h-5"  />
              </a>
              <a href="https://www.instagram.com/nettms.tech/?igsh=MThkZGRjbWpqbXpucQ%3D%3D&utm_source=qr#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/people/Nettms-Education/61561244227622/" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* For Companies */}
          <div>
            <h3 className="text-lg font-semibold mb-6">For Companies</h3>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-slate-300 hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#talent" className="text-slate-300 hover:text-white transition-colors">
                  Browse Talent
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-300 hover:text-white transition-colors">
                  Post a Job
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-slate-300 hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-slate-300 hover:text-white transition-colors">
                  Success Stories
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-300 hover:text-white transition-colors">
                  Partnership Program
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Resources</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors">
                  Hiring Guides
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors">
                  Tech Salary Reports
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors">
                  Industry Insights
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors">
                  Developer Profiles
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-slate-400 mt-1" />
                <div>
                  {/* <p className="text-slate-300">Career Stack Building,</p> */}
                  <p className="text-slate-300">Vamsee Estates Ameerpet,</p>
                  <p className="text-slate-300"> Hyderabad, Telangana - 500016</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-slate-400" />
                <a href="mailto:partner@nettms.in" className="text-slate-300 hover:text-white transition-colors">
                 info@nettms.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-slate-400" />
                <a href="tel:+919876543210" className="text-slate-300 hover:text-white transition-colors">
                  +91-9963384555
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-wrap items-center space-x-6 mb-4 md:mb-0">
              <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm">
                Data Security
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm">
                Refund Policy
              </a>
            </div>
            <div className="text-slate-400 text-sm">
              © 2025 NETTMS Pvt. Ltd. All rights reserved.
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="sticky bottom-0 bg-emerald-600 border-t border-emerald-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white">
            <div className="mb-2 sm:mb-0">
              <span className="font-semibold">Ready to hire exceptional developers?</span>
              <span className="ml-2 text-emerald-100">Get matched profiles in 24 hours</span>
            </div>
            <div className="flex space-x-3">
              <a href="#contact"><button className="px-6 py-2 bg-white text-emerald-600 rounded-lg font-medium hover:bg-emerald-50 transition-colors">
                Post Job
              </button></a>
              <a href="#contact"><button className="px-6 py-2 border border-emerald-400 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors">
                Request Talent
              </button></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;