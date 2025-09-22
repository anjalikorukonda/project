import React from 'react';
import { Star, Quote, Building, Users, Calendar } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "We hired 4 developers in just 15 days through NETTMS — no training needed. They integrated seamlessly with our team and started contributing immediately. This saved us months of recruitment and onboarding time.",
      name: "Aishwarya G.",
      title: "CTO",
      company: "StartupX",
      industry: "FinTech",
      teamSize: "25-50",
      rating: 5,
      results: {
        timeToHire: "15 days",
        developersHired: "4",
        costSavings: "₹8.5L"
      }
    },
    {
      quote: "NETTMS solved our internship-to-hire pipeline completely. The quality of candidates is exceptional, and their mentorship program ensures continuous growth. We've converted 8 out of 10 interns to full-time roles.",
      name: "Kiran T.",
      title: "HR Head",
      company: "CodeLabs",
      industry: "Product Development",
      teamSize: "100-200",
      rating: 5,
      results: {
        timeToHire: "7 days",
        developersHired: "12",
        conversionRate: "80%"
      }
    },
    {
      quote: "As a fast-growing startup, we needed developers who could hit the ground running. NETTMS delivered exactly that — skilled, motivated, and ready to tackle complex challenges from day one.",
      name: "Priya M.",
      title: "Founder & CEO",
      company: "TechFlow Solutions",
      industry: "SaaS",
      teamSize: "10-25",
      rating: 5,
      results: {
        timeToHire: "10 days",
        developersHired: "6",
        productionTime: "50% faster"
      }
    },
    {
      quote: "The skill-match accuracy is phenomenal. Every developer we've hired through NETTMS has exceeded our expectations. Their technical assessments are thorough and reliable.",
      name: "Rajesh K.",
      title: "Engineering Manager",
      company: "InnovateTech",
      industry: "E-commerce",
      teamSize: "200+",
      rating: 5,
      results: {
        timeToHire: "12 days",
        developersHired: "15",
        retentionRate: "95%"
      }
    }
  ];

  const stats = [
    { number: "200+", label: "Companies Trust Us", icon: <Building className="w-6 h-6" /> },
    { number: "500+", label: "Developers Placed", icon: <Users className="w-6 h-6" /> },
    { number: "95%", label: "Client Satisfaction", icon: <Star className="w-6 h-6" /> },
    { number: "10 days", label: "Average Time to Hire", icon: <Calendar className="w-6 h-6" /> }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Companies That Trust NETTMS
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            See how leading companies have transformed their hiring process and built 
            exceptional development teams with NETTMS talent solutions.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
              <div className="text-blue-800 flex justify-center mb-3">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-slate-800 mb-2">
                {stat.number}
              </div>
              <div className="text-slate-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              {/* Quote Icon */}
              <div className="text-blue-800 mb-4">
                <Quote className="w-8 h-8" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-lg text-slate-700 leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Author Info */}
              <div className="border-t border-slate-200 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-bold text-slate-800">
                      {testimonial.name}
                    </div>
                    <div className="text-slate-600">
                      {testimonial.title} at {testimonial.company}
                    </div>
                    <div className="text-sm text-slate-500">
                      {testimonial.industry} • {testimonial.teamSize} employees
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div className="grid grid-cols-3 gap-4 mt-4">
                  {Object.entries(testimonial.results).map(([key, value], idx) => (
                    <div key={idx} className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="font-bold text-emerald-600">{value}</div>
                      <div className="text-xs text-slate-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-4">
              Join 200+ Companies Building Great Teams with NETTMS
            </h3>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Don't let hiring challenges slow down your growth. Get access to pre-vetted, 
              job-ready developers and build your dream team faster than ever.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <a href="#contact"> <button className="px-8 py-4 bg-emerald-600 text-white rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors">
                Start Hiring Now
              </button></a>
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;