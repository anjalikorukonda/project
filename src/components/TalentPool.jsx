import React, { useState } from 'react';
import { Code, Database, Smartphone, Globe, Filter, Eye } from 'lucide-react';

const TalentPool = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Developers', count: 500 },
    { id: 'frontend', label: 'Frontend', count: 180 },
    { id: 'backend', label: 'Backend', count: 160 },
    { id: 'fullstack', label: 'Full-Stack', count: 120 },
    { id: 'mobile', label: 'Mobile', count: 40 },
     { id: 'civil', label: 'Civil', count: 140 }
  ];

  const developers = [
    {
      id: 1,
      name: "Priya S.",
      title: "Full-Stack Developer",
      experience: "2+ years",
      skills: ["React", "Node.js", "MongoDB", "Express"],
      specialization: "MERN Stack",
      availability: "Available Now",
      status: "immediate",
      projects: "12+ projects completed",
      rating: "4.9/5",
      type: "fullstack"
    },
    {
      id: 2,
      name: "Rahul K.",
      title: "Frontend Developer",
      experience: "3+ years",
      skills: ["React", "TypeScript", "Next.js", "Tailwind"],
      specialization: "Modern Frontend",
      availability: "Available Now",
      status: "immediate",
      projects: "15+ projects completed",
      rating: "4.8/5",
      type: "frontend"
    },
    {
      id: 3,
      name: "Amit T.",
      title: "Backend Developer",
      experience: "1+ years",
      skills: ["Python", "Django", "PostgreSQL", "AWS"],
      specialization: "Python Backend",
      availability: "Available in 2 weeks",
      status: "upcoming",
      projects: "8+ projects completed",
      rating: "4.7/5",
      type: "backend"
    },
    {
      id: 4,
      name: "Sneha M.",
      title: "Mobile Developer",
      experience: "2+ years",
      skills: ["React Native", "Flutter", "iOS", "Android"],
      specialization: "Cross-platform Mobile",
      availability: "Available Now",
      status: "immediate",
      projects: "20+ apps published",
      rating: "4.9/5",
      type: "mobile"
    },
    {
      id: 5,
      name: "Vikram R.",
      title: "DevOps Engineer",
      experience: "4+ years",
      skills: ["Docker", "Kubernetes", "AWS", "CI/CD"],
      specialization: "Cloud Infrastructure",
      availability: "Available Now",
      status: "immediate",
      projects: "25+ deployments",
      rating: "4.8/5",
      type: "backend"
    },
    {
      id: 6,
      name: "Ananya P.",
      title: "Frontend Developer",
      experience: "1+ years",
      skills: ["Vue.js", "JavaScript", "SCSS", "Firebase"],
      specialization: "Vue.js Expert",
      availability: "Available in 1 week",
      status: "upcoming",
      projects: "10+ projects completed",
      rating: "4.6/5",
      type: "frontend"
    },
    {
  id: 7,
  name: "Rahul S.",
  title: "BIM Specialist",
  experience: "3+ years",
  skills: ["Revit", "AutoCAD", "Navisworks", "BIM 360"],
  specialization: "Building Information Modeling (BIM)",
  availability: "Available Soon",
  status: "1-month notice",
  projects: "15+ construction projects",
  rating: "4.8/5",
  type: "civil"
},
{
  id: 8,
  name: "Dayakar",
  title: "BIM Coordinator",
  experience: "5+ years",
  skills: ["Revit", "ArchiCAD", "Navisworks", "Clash Detection", "BIM Execution Plans"],
  specialization: "3D Modeling & Coordination",
  availability: "Available Now",
  status: "immediate",
  projects: "25+ large-scale projects",
  rating: "4.9/5",
  type: "civil"
}


  ];

  const filteredDevelopers = selectedFilter === 'all' 
    ? developers 
    : developers.filter(dev => dev.type === selectedFilter);

  const getIcon = (type) => {
    switch (type) {
      case 'frontend': return <Globe className="w-5 h-5" />;
      case 'backend': return <Database className="w-5 h-5" />;
      case 'mobile': return <Smartphone className="w-5 h-5" />;
      default: return <Code className="w-5 h-5" />;
    }
  };

  return (
    <section id="talent" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Browse Our Talent Pool
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Get instant access to pre-vetted, job-ready developers with proven track records 
            and portfolio projects. All candidates are background-verified and skill-assessed.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedFilter === filter.id
                  ? 'bg-blue-800 text-white shadow-lg'
                  : 'bg-gray-100 text-slate-700 hover:bg-gray-200'
              }`}
            >
              <div className="flex items-center space-x-2">
                {getIcon(filter.id)}
                <span>{filter.label}</span>
                <span className="text-sm opacity-75">({filter.count})</span>
              </div>
            </button>
          ))}
        </div>

        {/* Developer Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredDevelopers.map((developer) => (
            <div key={developer.id} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-blue-300 transition-all">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">
                    {developer.name}
                  </h3>
                  <p className="text-slate-600 mb-2">{developer.title}</p>
                  <div className="flex items-center space-x-4 text-sm text-slate-500">
                    <span>{developer.experience}</span>
                    <span>•</span>
                    <span>{developer.rating}</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  developer.status === 'immediate' 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {developer.availability}
                </div>
              </div>

              {/* Specialization */}
              <div className="mb-4">
                <div className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-800 rounded-lg text-sm font-medium">
                  {getIcon(developer.type)}
                  <span className="ml-2">{developer.specialization}</span>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {developer.skills.map((skill, idx) => (
                    <span key={idx} className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="mb-6">
                <p className="text-sm text-slate-600">{developer.projects}</p>
              </div>

              {/* Actions */}
              <a href="#contact"><div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors">
                  Request Resume
                </button>
                <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
              </div></a>
            </div>
          ))}
        </div>

        {/* Load More / View All */}
        <div className="text-center">
          <button className="px-8 py-4 bg-blue-800 text-white rounded-lg font-semibold text-lg hover:bg-blue-900 transition-colors">
            View All {selectedFilter === 'all' ? '500+' : filters.find(f => f.id === selectedFilter)?.count} Developers
          </button>
          <p className="text-slate-600 mt-4">
            Or contact us for custom talent matching and bulk hiring options
          </p>
        </div>

        {/* Quick Access CTA */}
        <div className="mt-16 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-8 lg:p-12">
          <div className="text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-4">
              Need Developers for Your Project?
            </h3>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Skip the browsing and let our experts match you with the perfect developers 
              for your specific requirements. Get curated profiles within 24 hours.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact"><button className="px-8 py-4 bg-emerald-600 text-white rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors">
                Get Matched Profiles
              </button></a>
             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TalentPool;