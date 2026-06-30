import { motion } from "motion/react";
import { UtensilsCrossed, Hotel, Activity, Zap, Trees, CheckCircle } from "lucide-react";
import { INDUSTRIES } from "../data";

export default function Industries() {
  const getIcon = (name: string) => {
    switch (name) {
      case "UtensilsCrossed": return <UtensilsCrossed className="h-6 w-6 text-white" />;
      case "Hotel": return <Hotel className="h-6 w-6 text-white" />;
      case "Activity": return <Activity className="h-6 w-6 text-white" />;
      case "Zap": return <Zap className="h-6 w-6 text-white" />;
      case "Trees": return <Trees className="h-6 w-6 text-white" />;
      default: return <UtensilsCrossed className="h-6 w-6 text-white" />;
    }
  };

  return (
    <section className="bg-slate-900 py-20 lg:py-28 text-white" id="industries-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* Header Block */}
        <div className="max-w-2xl space-y-4 mb-16">
          <p className="text-[11px] font-bold tracking-widest text-emerald-400 uppercase">Sector Expertise</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Sectors We Safeguard
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed">
            Different industries face vastly different biological, social, and environmental audit constraints. We provide tailored verification schemes to help you achieve full compliance.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, idx) => (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg hover:border-emerald-500/30 hover:bg-slate-950 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Corner accent glow */}
              <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-emerald-500/5 blur-2xl" />

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-slate-800 p-3 text-emerald-400">
                    {getIcon(ind.iconName)}
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-extrabold text-emerald-400">{ind.stats}</p>
                    <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">{ind.statsLabel}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white">{ind.name}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{ind.description}</p>
                </div>

                {/* Specific Challenges */}
                <div className="border-t border-slate-800 pt-4 space-y-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Compliance Directives</p>
                  <div className="space-y-2">
                    {ind.challenges.map((challenge, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <CheckCircle className="h-3.5 w-3.5 mt-0.5 text-emerald-500 shrink-0" />
                        <span className="text-gray-300 leading-normal">{challenge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-bold text-emerald-400">
                <span>AHDO Audited Standard</span>
                <span>Active Protection</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Statistics Banner */}
        <div className="mt-20 rounded-2xl border border-slate-800 bg-slate-950 p-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
            <div className="space-y-1">
              <p className="text-4xl font-extrabold text-emerald-400">99.8%</p>
              <p className="text-xs font-semibold text-gray-400">Client Compliance Score</p>
              <p className="text-[10px] text-gray-600">Post-Audit validation</p>
            </div>
            <div className="space-y-1 border-t border-slate-800 pt-6 sm:border-t-0 sm:pt-0">
              <p className="text-4xl font-extrabold text-teal-400">200K+</p>
              <p className="text-xs font-semibold text-gray-400">Employees Certified</p>
              <p className="text-[10px] text-gray-600">Via ADA Academy Programs</p>
            </div>
            <div className="space-y-1 border-t border-slate-800 pt-6 lg:border-t-0 lg:pt-0">
              <p className="text-4xl font-extrabold text-blue-400">100%</p>
              <p className="text-xs font-semibold text-gray-400">Independent Testing</p>
              <p className="text-[10px] text-gray-600">ISO 17025 accredited labs</p>
            </div>
            <div className="space-y-1 border-t border-slate-800 pt-6 lg:border-t-0 lg:pt-0">
              <p className="text-4xl font-extrabold text-purple-400">24/7</p>
              <p className="text-xs font-semibold text-gray-400">Digital Reporting</p>
              <p className="text-[10px] text-gray-600">Accessible from any device</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
