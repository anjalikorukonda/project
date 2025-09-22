import React from 'react';
import { FileText, Search, Users, CheckCircle, ArrowRight } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Submit Requirements",
      description: "Share your role details, required skills, timeline, and team size. Our experts will understand your exact needs.",
      details: ["Job description & requirements", "Technology stack preferences", "Experience level needed", "Timeline & budget"],
      timeline: "15 minutes"
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "We Match & Curate",
      description: "Our team handpicks the best-fit candidates from our vetted talent pool based on your specific requirements.",
      details: ["AI-powered skill matching", "Manual expert review", "Background verification", "Portfolio assessment"],
      timeline: "24-48 hours"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "You Interview & Select",
      description: "Review curated profiles and interview your top choices. We facilitate the entire process and provide interview support.",
      details: ["Detailed candidate profiles", "Technical assessment reports", "Interview scheduling", "Decision support"],
      timeline: "3-7 days"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Onboard & Deploy",
      description: "We handle paperwork, onboarding, and provide continued mentorship to ensure smooth integration with your team.",
      details: ["Contract & legal support", "Onboarding assistance", "Mentorship programs", "Performance monitoring"],
      timeline: "1-2 days"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            How NETTMS Works for Companies
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Our streamlined process eliminates traditional hiring friction and gets you 
            quality developers faster than ever before.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Desktop Timeline */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 h-0.5 bg-slate-200"></div>
          
          <div className="grid lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Timeline dot for desktop */}
                <div className="hidden lg:block absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-800 rounded-full border-4 border-white shadow-lg"></div>
                
                {/* Card */}
                <div className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
                  <div className="text-blue-800 mb-4">
                    {step.icon}
                  </div>
                  
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-sm font-medium rounded-full mb-3">
                      Step {index + 1}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Details */}
                  <ul className="space-y-2 mb-4">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center text-sm text-slate-700">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {/* Timeline */}
                  <div className="flex items-center text-sm text-emerald-600 font-medium">
                    <div className="w-4 h-4 bg-emerald-100 rounded-full mr-2 flex items-center justify-center">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    </div>
                    {step.timeline}
                  </div>
                </div>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-6 mb-6">
                    <ArrowRight className="w-6 h-6 text-slate-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-800 to-slate-800 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              NETTMS Acts as Your Recruitment Partner with Zero Overhead
            </h3>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              No internal HR burden, no training costs, no hiring mistakes. 
              Just quality developers ready to contribute from day one.
            </p>
            
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <a href="#contact"><button className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 rounded-lg font-semibold text-lg transition-colors">
                Get Started Today
              </button></a>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;