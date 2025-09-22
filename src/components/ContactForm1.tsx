import React, { useState } from "react";
import { MapPin, Mail, Phone, Globe, Send, Building, Users } from "lucide-react";

const ContactForm1: React.FC = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    companySize: "",
    industry: "",
    roleDetails: "",
    numberOfHires: "",
    timeline: "",
    hiringMode: "",
    budget: "",
    specificSkills: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResponseMessage("");

    try {
      const form = new FormData();
      Object.keys(formData).forEach(key => {
        form.append(key, (formData as any)[key]);
      });

      await fetch(
        "https://script.google.com/macros/s/AKfycbyGWdPrGq2WsQpWKTPpsy4YIG20ivgHVt-Wav9s7ImBIpdbOiCYPBIf3hw694oQ_ZfPyQ/exec",
        {
          method: "POST",
          body: form,
          mode: "no-cors", // required for Google Apps Script
        }
      );

      setResponseMessage("✅ Submitted successfully!");
      setFormData({
        companyName: "",
        contactPerson: "",
        email: "",
        phone: "",
        companySize: "",
        industry: "",
        roleDetails: "",
        numberOfHires: "",
        timeline: "",
        hiringMode: "",
        budget: "",
        specificSkills: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      setResponseMessage("❌ Failed to submit form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Partner with NETTMS</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Ready to transform your hiring process? Let's discuss your requirements and find the perfect developers for your team.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Get in Touch</h3>
              <div className="space-y-6">
                {[
                  {
                    icon: <MapPin className="w-6 h-6 text-blue-800" />,
                    title: "Office Location",
                    content: "Vamsee Estates Ameerpet,Hyderabad,telangana-500016",
                  },
                  {
                    icon: <Mail className="w-6 h-6 text-emerald-800" />,
                    title: "Email",
                    content: "info@nettms.com",
                  },
                  {
                    icon: <Phone className="w-6 h-6 text-blue-800" />,
                    title: "Phone",
                    content: "+91-9963384555",
                  },
                  {
                    icon: <Globe className="w-6 h-6 text-emerald-800" />,
                    title: "Website",
                    content: "skillhunt.co",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">{item.icon}</div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">{item.title}</h4>
                      <p className="text-slate-600 whitespace-pre-line">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="mt-8 pt-8 border-t border-slate-200">
                <h4 className="font-semibold text-slate-800 mb-4">Quick Stats</h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: "500+", label: "Developers", bg: "bg-blue-50", text: "text-blue-800" },
                    { value: "200+", label: "Companies", bg: "bg-emerald-50", text: "text-emerald-800" },
                    { value: "95%", label: "Success Rate", bg: "bg-yellow-50", text: "text-yellow-800" },
                    { value: "10", label: "Avg Days", bg: "bg-purple-50", text: "text-purple-800" },
                  ].map((stat, idx) => (
                    <div key={idx} className={`text-center p-3 ${stat.bg} rounded-lg`}>
                      <div className={`text-2xl font-bold ${stat.text}`}>{stat.value}</div>
                      <div className="text-xs text-slate-600">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Post a Job / Start Collaboration</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Company Information */}
                <div className="border-b border-slate-200 pb-6">
                  <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                    <Building className="w-5 h-5 mr-2 text-blue-800" /> Company Information
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { name: "companyName", label: "Company Name *", placeholder: "Your Company Name", type: "text", required: true },
                      { name: "contactPerson", label: "Contact Person *", placeholder: "Your Full Name", type: "text", required: true },
                      { name: "email", label: "Email Address *", placeholder: "your.email@company.com", type: "email", required: true },
                      { name: "phone", label: "Phone Number *", placeholder: "+91-98765-43210", type: "tel", required: true },
                      { name: "industry", label: "Industry", placeholder: "e.g., FinTech, E-commerce, SaaS", type: "text", required: false },
                    ].map((field, idx) => (
                      <div key={idx}>
                        <label className="block text-sm font-medium text-slate-700 mb-2">{field.label}</label>
                        <input
                          type={field.type}
                          name={field.name}
                          value={(formData as any)[field.name]}
                          onChange={handleChange}
                          placeholder={field.placeholder}
                          required={field.required}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    ))}
                    {/* Company Size Dropdown */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Company Size</label>
                      <select
                        name="companySize"
                        value={formData.companySize}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Company Size</option>
                        <option value="1-10">1-10 employees</option>
                        <option value="11-50">11-50 employees</option>
                        <option value="51-100">51-100 employees</option>
                        <option value="101-500">101-500 employees</option>
                        <option value="500+">500+ employees</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Hiring Requirements */}
                <div className="border-b border-slate-200 pb-6">
                  <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                    <Users className="w-5 h-5 mr-2 text-emerald-800" /> Hiring Requirements
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Role Details *</label>
                      <textarea
                        name="roleDetails"
                        value={formData.roleDetails}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Describe the role, responsibilities, and requirements..."
                        required
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      {[
                        { name: "numberOfHires", label: "Number of Hires *", options: ["1", "2-5", "6-10", "10+"] },
                        { name: "timeline", label: "Timeline *", options: ["Immediate (1-7 days)", "Within 2 weeks", "Within 1 month", "Flexible"] },
                        { name: "hiringMode", label: "Hiring Mode *", options: ["Internship", "Contract", "Full-Time", "Contract-to-Hire"] },
                      ].map((field, idx) => (
                        <div key={idx}>
                          <label className="block text-sm font-medium text-slate-700 mb-2">{field.label}</label>
                          <select
                            name={field.name}
                            value={(formData as any)[field.name]}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select</option>
                            {field.options.map((option, i) => (
                              <option key={i} value={option.toLowerCase().replace(/\s+/g, "")}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Budget Range (Optional)</label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select Budget Range</option>
                          <option value="15-25k">₹15,000 - ₹25,000/month</option>
                          <option value="25-40k">₹25,000 - ₹40,000/month</option>
                          <option value="40-60k">₹40,000 - ₹60,000/month</option>
                          <option value="60k+">₹60,000+/month</option>
                          <option value="discuss">Prefer to discuss</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Specific Skills Required</label>
                        <input
                          type="text"
                          name="specificSkills"
                          value={formData.specificSkills}
                          onChange={handleChange}
                          placeholder="React, Node.js, Python, AWS..."
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Additional Requirements or Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us more about your project, team culture, or any specific requirements..."
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-lg transition-colors ${
                      loading ? "bg-gray-400 cursor-not-allowed" : "bg-emerald-600 text-white hover:bg-emerald-700"
                    }`}
                  >
                    {loading ? "Submitting..." : <><Send className="w-5 h-5 mr-2" /> Submit Requirements & Get Matched</>}
                  </button>
                  <p className="text-center text-sm text-slate-600 mt-3">
                    We'll get back to you within 24 hours with curated developer profiles
                  </p>
                  {responseMessage && (
                    <p className="text-center mt-3 font-medium text-slate-700">{responseMessage}</p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm1;
