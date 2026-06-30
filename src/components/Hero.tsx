import { ShieldCheck, Award, Users, ChevronRight } from "lucide-react";

interface HeroProps {
  onNavigate: (view: string) => void;
  onOpenConsultation: () => void;
}

export default function Hero({ onNavigate, onOpenConsultation }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white lg:py-32" id="hero-section">
      {/* Dynamic Ambient Background Accents */}
      <div className="absolute top-0 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[100px]" />

      {/* Grid line patterns for structural feel (SGS-style tech aspect) */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Headline and Narrative Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span>Where you rely and develop!</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white">
              Securing Global Standards. <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
                Enabling Sustainable Growth.
              </span>
            </h1>

            <p className="max-w-2xl text-base text-gray-300 sm:text-lg leading-relaxed">
              AHDO (Advanced Health Development Organization) provides world-class testing, auditing,
              certification, training, and specialized AI compliance consulting. Presented in six countries 
              and serving over sixty-five countries globally, we turn regulatory risk into long-term market leadership.
            </p>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onOpenConsultation}
                className="group flex items-center gap-2 rounded-md bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-500 active:scale-95 transition-all"
              >
                Request Corporate Consult
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => onNavigate("services")}
                className="rounded-md border border-slate-800 bg-slate-900/40 px-6 py-3 text-sm font-semibold text-gray-200 hover:bg-slate-800 hover:text-white transition-all"
              >
                Explore Divisions
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="pt-8 border-t border-slate-800 grid grid-cols-3 gap-6">
              <div>
                <p className="text-3xl font-extrabold text-emerald-400">65+</p>
                <p className="text-xs font-medium text-gray-400 mt-1">Countries Served</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-teal-400">1,200+</p>
                <p className="text-xs font-medium text-gray-400 mt-1">Enterprise Partners</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-blue-400">20+</p>
                <p className="text-xs font-medium text-gray-400 mt-1">Years Compliance Leadership</p>
              </div>
            </div>
          </div>

          {/* Interactive Hero Asset / Graphic */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[420px] rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-md">
              <div className="absolute -top-3 -right-3 h-12 w-12 rounded-lg bg-emerald-600/20 flex items-center justify-center border border-emerald-500/30">
                <Award className="h-6 w-6 text-emerald-400" />
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-slate-800 p-2 text-emerald-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Verification Hub</h3>
                    <p className="text-[10px] text-gray-400">Real-time Certification Ledger</p>
                  </div>
                </div>

                {/* Simulated live status box */}
                <div className="rounded-xl bg-slate-950 p-4 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-gray-400">Active Audit Feeds</span>
                    <span className="flex items-center gap-1 text-emerald-400 font-bold">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                      SECURE LIVE
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between p-2 rounded bg-slate-900/60 border-l-2 border-emerald-500">
                      <span className="text-gray-300 font-medium">Grand Oasis Kitchen</span>
                      <span className="text-emerald-400 font-semibold">91.3% (Passed)</span>
                    </div>
                    <div className="flex justify-between p-2 rounded bg-slate-900/60 border-l-2 border-teal-500">
                      <span className="text-gray-300 font-medium">Al-Ahram Packing Line</span>
                      <span className="text-teal-400 font-semibold">ISO Audit Verified</span>
                    </div>
                  </div>
                </div>

                {/* Trust callout */}
                <div className="flex items-center gap-4 bg-emerald-950/20 border border-emerald-900/30 rounded-xl p-3">
                  <div className="flex -space-x-2">
                    <div className="h-8 w-8 rounded-full bg-emerald-600 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold">M</div>
                    <div className="h-8 w-8 rounded-full bg-teal-600 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold">Y</div>
                    <div className="h-8 w-8 rounded-full bg-blue-600 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold">R</div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Trusted by International Brands</p>
                    <p className="text-[10px] text-emerald-400">Accredited by UKAS, EGAC, DAkkS</p>
                  </div>
                </div>

                <button 
                  onClick={() => onNavigate("portal")}
                  className="w-full rounded-md bg-emerald-600 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-500 active:scale-98 transition-all"
                >
                  Access Secure Client Portal
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
