import React, { useState } from "react";
import { motion } from "motion/react";
import { Landmark, Phone, Mail, Send, CheckCircle, ShieldCheck } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    industry: "Food Manufacturing",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", industry: "Food Manufacturing", message: "" });
    }, 5000);
  };

  return (
    <section className="bg-slate-50 py-20 lg:py-28" id="contact-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          
          {/* Left Column: Office details & map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] font-bold tracking-widest text-emerald-600 uppercase">Contact Directory</p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Global Headquarters
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Connect with our team of elite regulatory auditors. Request standard quotes, sample audits, or custom climate strategy consultations.
              </p>
            </div>

            {/* Main Office Card */}
            <div className="rounded-2xl border border-gray-150 bg-white p-6 shadow-md space-y-5">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                  <Landmark className="h-6 w-6" />
                </div>
                <div className="space-y-1.5 text-xs">
                  <h3 className="font-bold text-slate-950">Egypt Head Office</h3>
                  <p className="text-slate-500 leading-normal">
                    Villa 45, 270 St, New Maadi, 11742, Cairo, Egypt.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-gray-100 pt-5">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                  <Phone className="h-6 w-6" />
                </div>
                <div className="space-y-1.5 text-xs">
                  <h3 className="font-bold text-slate-950">Telecommunications</h3>
                  <p className="text-slate-500 font-medium">Main Office: +2 02 27041229</p>
                  <p className="text-slate-400">Hours: Sunday - Thursday, 9:00 AM - 5:00 PM (GMT+2)</p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-gray-100 pt-5">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Mail className="h-6 w-6" />
                </div>
                <div className="space-y-1.5 text-xs">
                  <h3 className="font-bold text-slate-950">Electronic Enquiries</h3>
                  <p className="text-slate-500 font-semibold">General: info@ahdo.co</p>
                  <p className="text-slate-400">Audit Requests: verification@ahdo.co</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl border border-gray-200 overflow-hidden bg-slate-900 h-64 relative flex items-center justify-center text-center p-6">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] bg-[size:16px_16px] -z-10" />
              <div className="space-y-3">
                <ShieldCheck className="h-10 w-10 text-emerald-400 mx-auto animate-pulse" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white">Cairo Hub Geolocation Coordinate</h4>
                  <p className="text-[10px] text-gray-500 font-mono">Latitude 29.9822° N, Longitude 31.2844° E</p>
                </div>
                <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-[9px] font-bold text-emerald-400 border border-emerald-500/20">
                  SECURE OFFICE VERIFIED
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-gray-150 bg-white p-6 shadow-xl md:p-8">
              
              {submitted ? (
                <div className="py-20 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950">Inquiry Securely Filed</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. Your corporate consultation ticket has been logged into our Cairo HQ directory. An audit coordinator will reach out to you at <strong>{formData.email}</strong> within 12 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-black text-slate-950">Submit Request for Quotation</h3>
                    <p className="text-xs text-slate-500">All information is held under international data confidentiality protocols.</p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 text-xs">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-slate-700">Full Name / Corporate Title</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Dr. / Eng. / Mr. / Ms."
                        className="w-full rounded-md border border-gray-200 p-3 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-slate-700">Corporate Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="yourname@corporation.com"
                        className="w-full rounded-md border border-gray-200 p-3 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-slate-700">Phone Number (with Country Code)</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+20 1xx xxxx xxx"
                        className="w-full rounded-md border border-gray-200 p-3 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-semibold text-slate-700">Enterprise Sector</label>
                      <select
                        name="industry"
                        value={formData.industry}
                        onChange={handleInputChange}
                        className="w-full rounded-md border border-gray-200 p-3 focus:border-emerald-500 focus:outline-none"
                      >
                        <option value="Food Manufacturing">Food Manufacturing & Packing</option>
                        <option value="Hospitality">Hotels, Resorts & Catering</option>
                        <option value="Healthcare">Hospitals & Biosafety</option>
                        <option value="Energy">Energy, Oil & Chemical Refinery</option>
                        <option value="Agriculture">Agriculture & Sustainability</option>
                        <option value="Other">Other Industrial Sector</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label className="font-semibold text-slate-700">Scope of Work Enquiries / Auditing Goals</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please detail your facility layout, size, certifications sought, and preferred schedules..."
                      className="w-full rounded-md border border-gray-200 p-3 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-md bg-slate-900 py-3 text-xs font-semibold text-white hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Send className="h-4 w-4" />
                    File Request For Proposal
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
