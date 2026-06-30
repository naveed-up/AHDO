import { motion } from "motion/react";
import { MessageSquare, Calendar, Eye, FileSpreadsheet, Award, RefreshCw, ChevronDown } from "lucide-react";

export default function Process() {
  const steps = [
    {
      no: "01",
      title: "Consultation",
      desc: "Initial discussion to outline your operations, identify global standards requirements, and assess your needs.",
      icon: <MessageSquare className="h-5 w-5 text-emerald-600" />
    },
    {
      no: "02",
      title: "Planning",
      desc: "Formulating detailed audit frameworks, establishing customized checklists, and scheduling on-site timelines.",
      icon: <Calendar className="h-5 w-5 text-emerald-600" />
    },
    {
      no: "03",
      title: "Audit & Inspection",
      desc: "Rigorous physical inspections, hand/surface microbial sampling, layout validations, and operational coaching.",
      icon: <Eye className="h-5 w-5 text-emerald-600" />
    },
    {
      no: "04",
      title: "Actionable Reporting",
      desc: "Comprehensive digital results listing compliance scores (Hygienic, Cleaning, Maintenance) and deviations.",
      icon: <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
    },
    {
      no: "05",
      title: "Certification Approval",
      desc: "Issuing globally valid certification in joint alignment with prestigious bodies (RoyalCert, Swiss Approval).",
      icon: <Award className="h-5 w-5 text-emerald-600" />
    },
    {
      no: "06",
      title: "Continuous Follow-up",
      desc: "Ongoing support, biannual validation checks, and ADA Development Academy staff training to sustain high scores.",
      icon: <RefreshCw className="h-5 w-5 text-emerald-600" />
    }
  ];

  return (
    <section className="bg-slate-50 py-20 lg:py-28" id="process-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* Section title */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <p className="text-[11px] font-bold tracking-widest text-emerald-600 uppercase">Our Methodology</p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Sustained Verification Workflow
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            How we partner with you from day one to establish, audit, and certify compliant, sustainable systems.
          </p>
        </div>

        {/* Desktop Step Flow */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6 relative">
          
          {/* Connecting arrow line background for desktop only */}
          <div className="hidden lg:block absolute left-4 right-4 top-1/3 border-t-2 border-dashed border-gray-200 -z-10" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.no}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="relative rounded-2xl border border-gray-150 bg-white p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    Step {step.no}
                  </span>
                  <div className="rounded-lg bg-slate-50 p-2 border border-gray-100">
                    {step.icon}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm font-extrabold text-slate-950">{step.title}</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>

              {/* Arrow downwards indicating next step, except last */}
              {idx < steps.length - 1 && (
                <div className="lg:hidden mt-4 flex justify-center text-gray-300">
                  <ChevronDown className="h-5 w-5" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
