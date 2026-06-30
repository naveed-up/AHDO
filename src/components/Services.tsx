import { useState } from "react";
import { motion } from "motion/react";
import { ShieldCheck, GraduationCap, Bug, Sparkles, Leaf, Factory, Award, Droplet, ArrowRight, X, ChevronRight, Smile, Users, Palette } from "lucide-react";
import { SERVICES } from "../data";
import { Service } from "../types";

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Safety", "Certification", "Consulting", "Training", "Environmental", "Testing"];

  const getIcon = (name: string, className: string = "h-6 w-6") => {
    switch (name) {
      case "ShieldCheck": return <ShieldCheck className={className} />;
      case "GraduationCap": return <GraduationCap className={className} />;
      case "Bug": return <Bug className={className} />;
      case "Sparkles": return <Sparkles className={className} />;
      case "Leaf": return <Leaf className={className} />;
      case "Factory": return <Factory className={className} />;
      case "Award": return <Award className={className} />;
      case "Droplet": return <Droplet className={className} />;
      case "Smile": return <Smile className={className} />;
      case "Users": return <Users className={className} />;
      case "Palette": return <Palette className={className} />;
      default: return <ShieldCheck className={className} />;
    }
  };

  const filteredServices = activeCategory === "All" 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <section className="bg-white py-20 lg:py-28" id="services-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <p className="text-[11px] font-bold tracking-widest text-emerald-600 uppercase">Core Competencies</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Our Professional Services
            </h2>
            <p className="max-w-xl text-xs text-slate-500 leading-relaxed">
              AHDO offers premium enterprise inspection, testing, and system certifications. Click on any sector to view comprehensive technical details.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-150"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {filteredServices.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => setSelectedService(service)}
              className="group cursor-pointer rounded-2xl border border-gray-150 bg-white p-6 shadow-sm hover:-translate-y-1.5 hover:border-emerald-500/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-800 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                  {getIcon(service.iconName)}
                </div>
                
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                  {service.category}
                </span>
                
                <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {service.title}
                </h3>
                
                <p className="mt-3 text-xs text-slate-500 leading-relaxed line-clamp-3">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Service Expansion Sheet/Modal */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl md:p-8 scrollbar-none"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-950 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                    {getIcon(selectedService.iconName, "h-7 w-7")}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                      AHDO Division • {selectedService.category}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-950">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedService.description}
                </p>

                <div className="border-t border-gray-100 pt-6">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
                    Key Deliverables & Specifications
                  </h4>
                  
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {selectedService.details.map((detail, index) => (
                      <div key={index} className="flex items-start gap-2.5">
                        <ChevronRight className="h-4 w-4 mt-0.5 text-emerald-500 shrink-0" />
                        <span className="text-xs font-medium text-slate-700 leading-normal">
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-gray-400">
                    Advanced Health Development Organization
                  </span>
                  <button 
                    onClick={() => {
                      setSelectedService(null);
                      // Scroll to contact
                      document.getElementById("contact-section")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="rounded-md bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                  >
                    Request Service Proposal
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

      </div>
    </section>
  );
}
