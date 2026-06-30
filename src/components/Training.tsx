import React, { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, Clock, ShieldCheck, Users, Search, Send, X, BookOpen, Check } from "lucide-react";
import { TRAINING_PROGRAMS } from "../data";
import { TrainingProgram } from "../types";

export default function Training() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(null);
  const [enrollmentSubmitted, setEnrollmentSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    attendees: "1"
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnrollmentSubmitted(true);
    setTimeout(() => {
      // Clear after few seconds
      setEnrollmentSubmitted(false);
      setSelectedProgram(null);
      setFormData({ fullName: "", email: "", phone: "", company: "", attendees: "1" });
    }, 4000);
  };

  const filteredPrograms = TRAINING_PROGRAMS.filter(prog => 
    prog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prog.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prog.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="bg-white py-20 lg:py-28" id="training-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <p className="text-[11px] font-bold tracking-widest text-emerald-600 uppercase">ADA - AHDO Development Academy</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Professional Development & Certifications
            </h2>
            <p className="max-w-xl text-xs text-slate-500 leading-relaxed">
              Developing individuals into competitive global calibers. Fully approved by international training bodies including Highfield International-UK and the American University for Continuing Learning (AUCL).
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses (e.g. HACCP, ISO)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-gray-250 bg-slate-50 py-2.5 pl-10 pr-4 text-xs font-medium focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* Programs list */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredPrograms.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-2xl border border-gray-150 bg-white p-6 shadow-sm hover:border-emerald-500/30 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 uppercase">
                    {prog.category}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-gray-400">
                    {prog.code}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-950 leading-snug">{prog.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{prog.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4 text-xs">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="h-4 w-4 text-emerald-600" />
                    <span>Duration: <strong>{prog.duration}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Users className="h-4 w-4 text-emerald-600" />
                    <span>Audience: <strong>{prog.category}</strong></span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {prog.approvedBy.map(app => (
                    <span key={app} className="inline-flex items-center gap-1 rounded bg-slate-50 border border-gray-150 px-2 py-0.5 text-[9px] font-bold text-gray-500 uppercase">
                      <ShieldCheck className="h-3 w-3 text-emerald-500" />
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-medium">Approved Course Syllabus</span>
                <button
                  onClick={() => setSelectedProgram(prog)}
                  className="rounded-md bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                >
                  Enroll / Inquiry
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enrollment Modal */}
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl md:p-8 scrollbar-none"
            >
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute right-4 top-4 rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-950"
              >
                <X className="h-5 w-5" />
              </button>

              {enrollmentSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-950">Enrollment Inquiry Received</h3>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                    Thank you. Our ADA Academy registrars will contact you within 24 hours with syllabus materials, payment links, and scheduling details.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnrollSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase">ADA Academy Registration</span>
                    <h3 className="text-lg font-bold text-slate-950">{selectedProgram.title}</h3>
                    <p className="text-xs text-gray-400">Course code: {selectedProgram.code}</p>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700">Full Name</label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Dr. / Eng. / Mr. / Ms."
                        className="w-full rounded-xl border border-gray-200 p-2.5 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700">Corporate Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-gray-200 p-2.5 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+20 1xx xxxx xxx"
                        className="w-full rounded-xl border border-gray-200 p-2.5 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700">Company Name</label>
                      <input
                        type="text"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Corporate entity"
                        className="w-full rounded-xl border border-gray-200 p-2.5 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700">Number of Attendees</label>
                      <select
                        name="attendees"
                        value={formData.attendees}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border border-gray-200 p-2.5 focus:border-emerald-500 focus:outline-none"
                      >
                        <option value="1">1 Person (Individual Certification)</option>
                        <option value="2-5">2 to 5 Persons (Slight discount)</option>
                        <option value="6-15">6 to 15 Persons (Corporate package)</option>
                        <option value="15+">More than 15 Persons (Custom dates)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-md bg-emerald-600 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Submit Enrollment Application
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}

      </div>
    </section>
  );
}
