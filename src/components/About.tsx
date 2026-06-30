import { motion } from "motion/react";
import { ShieldAlert, Trophy, HeartHandshake, Lightbulb, Milestone, Landmark, Globe2 } from "lucide-react";
import { CORE_VALUES } from "../data";

export default function About() {
  const getIcon = (name: string) => {
    switch (name) {
      case "ShieldAlert": return <ShieldAlert className="h-6 w-6 text-emerald-600" />;
      case "Trophy": return <Trophy className="h-6 w-6 text-emerald-600" />;
      case "HeartHandshake": return <HeartHandshake className="h-6 w-6 text-emerald-600" />;
      case "Lightbulb": return <Lightbulb className="h-6 w-6 text-emerald-600" />;
      case "Milestone": return <Milestone className="h-6 w-6 text-emerald-600" />;
      default: return <ShieldAlert className="h-6 w-6 text-emerald-600" />;
    }
  };

  return (
    <section className="bg-slate-50 py-20 lg:py-28" id="about-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* Main Header / Intro Block */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] font-bold tracking-widest text-emerald-600 uppercase">Global Corporate Profile</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Who We Are
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              AHDO is one of the leading global names providing integrated sustainable development solutions 
              in the fields of Public Health, Food and Water Safety, Infection Prevention and Control, Pest Management, 
              Cleaning and Disinfection, Health and Nutrition, Occupational Health and Safety, and Environmental Management.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              Our effective, validated solutions impact the overall sustainable development goals, enhancing the 
              performance and welfare of individuals, private business operators, non-profit organizations, and governments worldwide. 
              With regional presence in six countries around the Middle East and Africa and a portfolio spanning over sixty-five countries, we provide sustained management system verification customized to the unique size and nature of each success partner.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gray-150 bg-white p-6 shadow-xl space-y-6">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                  <Globe2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Our Vision</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    To be the number one worldwide leading corporate in public health and sustainable development.
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6 flex items-start gap-4">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                  <Landmark className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Our Mission</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Leading public health and development companies to make people’s lives safer and much better. Our tools to achieve this are robust strategic planning, strict ethical values, and highly responsible operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="mt-20 space-y-12">
          <div className="text-center space-y-4">
            <p className="text-[11px] font-bold tracking-widest text-emerald-600 uppercase">Ethical Governance</p>
            <h3 className="text-2xl font-bold text-slate-950">Our 5 Core Values</h3>
            <p className="mx-auto max-w-xl text-xs text-slate-500">
              Our work is defined by strict international auditing morals. We operate under a rigid code of honor, excellence, and proactive care.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {CORE_VALUES.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    {getIcon(val.iconName)}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{val.title}</h4>
                  <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
                <div className="mt-4 border-t border-gray-100 pt-2 text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                  Value 0{idx + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Corporate Profile Snapshot */}
        <div className="mt-24 rounded-2xl bg-slate-900 px-6 py-12 text-white lg:px-12">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-2">
              <span className="text-emerald-400 font-bold text-xs uppercase tracking-widest">Cairo Main HQ</span>
              <h4 className="text-xl font-bold">New Maadi Office</h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Villa 45, 270 St, New Maadi, 11742, Cairo, Egypt. <br />
                Overseeing audits, certifications, and compliance programs in 20+ Arab countries and Latin America.
              </p>
            </div>
            
            <div className="space-y-2">
              <span className="text-teal-400 font-bold text-xs uppercase tracking-widest">Accreditation</span>
              <h4 className="text-xl font-bold">Lab Network Standards</h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                All AHDO laboratories and third-party calibration systems are ISO/IEC 17025 accredited by international bodies including UKAS and EGAC.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Strategic Partnering</span>
              <h4 className="text-xl font-bold">International Alliances</h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Joint audit pathways in collaboration with Swiss Approval, RoyalCert, PCI, and Nexus enable our clients to obtain rapid, verified compliance certifications.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
