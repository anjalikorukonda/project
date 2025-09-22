import React from 'react';
import { ArrowRight, CheckCircle, Clock, Target, DollarSign } from 'lucide-react';

const Hero = () => {
  return (
    <section  id="hero" className="bg-gradient-to-br from-blue-900 via-blue-800 to-slate-800 text-white py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-emerald-600/20 border border-emerald-400/30 rounded-full text-emerald-300 text-xs sm:text-sm font-medium">
                <CheckCircle className="w-4 h-4 mr-2" />
                Trusted by 200+ Companies
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">
                Hire Smarter with{' '}
                <span className="text-emerald-400">NETTMS</span>{' '}
                Talent Solutions
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-blue-100 leading-relaxed">
                We train, evaluate, and deliver job-ready developers — so you don't have to. 
                Skip the hiring headaches and get pre-vetted talent ready to contribute from day one.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Clock className="w-5 h-5 text-emerald-400" />
                <span className="text-blue-100 text-sm sm:text-base">Hire in 7-14 days</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Target className="w-5 h-5 text-emerald-400" />
                <span className="text-blue-100 text-sm sm:text-base">95% skill match rate</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <DollarSign className="w-5 h-5 text-emerald-400" />
                <span className="text-blue-100 text-sm sm:text-base">FREE hiring process</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span className="text-blue-100 text-sm sm:text-base">Zero training overhead</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href="#contact" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-emerald-600 hover:bg-emerald-700 rounded-lg font-semibold text-base sm:text-md transition-colors h-12 ">
                  Request Talent
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </a>
              
              <a href="#contact" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 border-2 border-white/30 hover:border-white/50 hover:bg-white/10 rounded-lg font-semibold text-base sm:text-md transition-all h-12">
                  Book Consultation
                </button>
              </a>
              
              <a href="#contact" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-blue-700 hover:bg-blue-600 rounded-lg font-semibold text-base sm:text-md transition-colors h-12">
                  Post a Job
                </button>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="pt-6 sm:pt-8 border-t border-blue-700/50">
              <p className="text-blue-200 text-xs sm:text-sm mb-3 sm:mb-4">Trusted by leading companies:</p>
              <div className="flex flex-wrap gap-3 sm:gap-6 text-blue-300">
                <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 rounded text-xs sm:text-sm font-medium">TechCorp</div>
                <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 rounded text-xs sm:text-sm font-medium">StartupX</div>
                <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 rounded text-xs sm:text-sm font-medium">CodeLabs</div>
                <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 rounded text-xs sm:text-sm font-medium">InnovateTech</div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-6 sm:p-8">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Ready-to-Deploy Developers</h3>
                  <p className="text-sm sm:text-base text-blue-200">Pre-trained • Vetted • Job-Ready</p>
                </div>
                
                {/* Mock Developer Cards */}
                <div className="space-y-3 sm:space-y-4">
                  {[
                    { name: "Priya S.", role: "Full-Stack Developer", skills: "MERN • React • Node.js", status: "Available Now", statusColor: "text-emerald-400", exp: "2+ years exp" },
                    { name: "Rahul K.", role: "Frontend Developer", skills: "React • TypeScript • Next.js", status: "Available Now", statusColor: "text-emerald-400", exp: "3+ years exp" },
                    { name: "Amit T.", role: "Backend Developer", skills: "Python • Django • AWS", status: "Available Soon", statusColor: "text-yellow-400", exp: "1+ years exp" }
                  ].map((dev, idx) => (
                    <div key={idx} className="bg-white/10 border border-white/20 rounded-lg p-3 sm:p-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                        <div className="mb-2 sm:mb-0">
                          <h4 className="font-semibold text-sm sm:text-base">{dev.name}</h4>
                          <p className="text-xs sm:text-sm text-blue-200">{dev.role}</p>
                          <p className="text-xs text-emerald-300">{dev.skills}</p>
                        </div>
                        <div className="text-left sm:text-right">
                          <div className={`${dev.statusColor} font-semibold text-xs sm:text-sm`}>{dev.status}</div>
                          <div className="text-xs text-blue-200">{dev.exp}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full py-2.5 sm:py-3 bg-emerald-600/20 border border-emerald-400/30 rounded-lg text-emerald-300 font-medium hover:bg-emerald-600/30 transition-colors text-sm sm:text-base">
                  View All 500+ Developers
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
