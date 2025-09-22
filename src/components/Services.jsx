import React from 'react';
import { Users, Clock, Target, DollarSign, Shield, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Vetted Interns & Junior Developers",
      description: "Pre-screened candidates with proven skills and project experience. No more filtering through hundreds of unqualified resumes.",
      benefits: ["Technical assessments completed", "Portfolio projects reviewed", "Soft skills evaluated"]
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Fast & Scalable Hiring",
      description: "Hire 1 developer or build entire teams within weeks, not months. Our streamlined process eliminates traditional hiring delays.",
      benefits: ["7-14 day hiring timeline", "Batch hiring available", "Immediate onboarding support"]
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Skill-Match Based Recommendations",
      description: "Our proprietary matching algorithm ensures you get developers whose skills perfectly align with your project requirements.",
      benefits: ["95% skill match accuracy", "Technology stack alignment", "Experience level matching"]
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Reduced Hiring & Onboarding Costs",
      description: "Cut your recruitment expenses by 60% while improving hire quality. No recruitment fees, no training costs, no hiring mistakes.",
      benefits: ["Zero recruitment fees", "No training overhead", "Reduced turnover costs"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Long-term Collaboration Options",
      description: "From internship-to-hire programs to dedicated development teams, we offer flexible engagement models that grow with your needs.",
      benefits: ["Internship programs", "Contract-to-hire", "Dedicated teams"]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Continuous Mentorship & Support",
      description: "Our developers come with ongoing mentorship and technical support, ensuring they remain productive and up-to-date.",
      benefits: ["Technical mentoring", "Skill development", "Performance monitoring"]
    }
  ];

  const models = [
    {
      title: "Internship Programs",
      description: "3-6 month structured programs with conversion potential",
      features: ["Stipend-based", "Mentored learning", "Performance tracking", "Full-time conversion option"]
    },
    {
      title: "Contract-to-Hire",
      description: "Risk-free trial periods before permanent hiring",
      features: ["1-3 month contracts", "Performance evaluation", "Seamless transition", "No additional fees"]
    },
    {
      title: "Direct Full-Time Hiring",
      description: "Immediate permanent placement with job-ready developers",
      features: ["Pre-vetted candidates", "Immediate availability", "Full documentation", "30-day guarantee"]
    },
    {
      title: "Talent Pool Access",
      description: "Subscription-based access to our entire developer network",
      features: ["Priority matching", "Bulk hiring discounts", "Dedicated account manager", "Custom skill development"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Why Companies Choose NETTMS
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We eliminate the traditional hiring challenges and deliver pre-trained, job-ready developers 
            who can contribute to your projects from day one.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-blue-800 mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center text-sm text-slate-700">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3"></div>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Hiring Models */}
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-800 mb-4">
              Flexible Hiring Models Available
            </h3>
            <p className="text-lg text-slate-600">
              Choose the engagement model that best fits your business needs and budget
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {models.map((model, index) => (
              <div key={index} className="border border-slate-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition-all">
                <h4 className="text-lg font-bold text-slate-800 mb-3">
                  {model.title}
                </h4>
                <p className="text-slate-600 text-sm mb-4">
                  {model.description}
                </p>
                <ul className="space-y-2">
                  {model.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-slate-700">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <a href="#contact"><button className="px-8 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
                Start Hiring Today
              </button></a>
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;