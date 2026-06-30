import React, { useState, useEffect } from "react";
import { PhoneCall, X, ShieldCheck, Mail, Phone, Clock, ArrowRight, HelpCircle } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Industries from "./components/Industries";
import Process from "./components/Process";
import Training from "./components/Training";
import Portal from "./components/Portal";
import Insights from "./components/Insights";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activeView, setActiveView] = useState<string>("home");
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [modalData, setModalData] = useState({
    name: "",
    email: "",
    phone: "",
    division: "Food Safety & Hygiene (FS&H)",
    scope: ""
  });

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeView]);

  const handleModalInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setModalData({ ...modalData, [e.target.name]: e.target.value });
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalSubmitted(true);
    setTimeout(() => {
      setModalSubmitted(false);
      setConsultationOpen(false);
      setModalData({ name: "", email: "", phone: "", division: "Food Safety & Hygiene (FS&H)", scope: "" });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex flex-col justify-between">
      
      {/* Sticky Header */}
      <Header 
        activeView={activeView} 
        onNavigate={(view) => setActiveView(view)} 
        onOpenConsultation={() => setConsultationOpen(true)}
      />

      {/* Main Core Content Views */}
      <main className="flex-1">
        {activeView === "home" && (
          <>
            <Hero 
              onNavigate={(view) => setActiveView(view)} 
              onOpenConsultation={() => setConsultationOpen(true)}
            />
            <About />
            <Services />
            <Industries />
            <Process />
            <Insights />
            <Contact />
          </>
        )}

        {activeView === "services" && <Services />}
        {activeView === "industries" && <Industries />}
        {activeView === "training" && <Training />}
        {activeView === "portal" && <Portal />}
        {activeView === "about" && <About />}
        {activeView === "contact" && <Contact />}
      </main>

      {/* Corporate Certification & Partner Banner (Pre-Footer) */}
      <section className="bg-slate-100 py-12 border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-1 text-center lg:text-left">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">AHDO Global Conformity</span>
              <h4 className="text-sm font-bold text-slate-900">Recognized Joint Audits & Certifications</h4>
              <p className="text-xs text-slate-500">In alliance with Swiss Approval, RoyalCert, PCI, and Nexus systems.</p>
            </div>
            
            {/* Minimalist Accreditations logos mock */}
            <div className="flex flex-wrap items-center justify-center gap-6">
              <div className="rounded border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 font-mono">UKAS CERT</div>
              <div className="rounded border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 font-mono">EOS STANDARDS</div>
              <div className="rounded border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 font-mono">DAkkS SYSTEM</div>
              <div className="rounded border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 font-mono">JAS-ANZ APPROVED</div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <Footer onNavigate={(view) => setActiveView(view)} />

      {/* Persistent Get Consultation Modal */}
      {consultationOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl md:p-8 scrollbar-none">
            <button
              onClick={() => setConsultationOpen(false)}
              className="absolute right-4 top-4 rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-950"
            >
              <X className="h-5 w-5" />
            </button>

            {modalSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <ShieldCheck className="h-10 w-10" />
                </div>
                <h3 className="text-lg font-bold text-slate-950">Consultation Ticket Filed</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                  Thank you. Your corporate request for <strong>{modalData.division}</strong> has been logged. An AHDO compliance officer will phone you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase">AHDO Corporate Relations</span>
                  <h3 className="text-lg font-black text-slate-950">Schedule Public Health Consultation</h3>
                  <p className="text-xs text-gray-500">Request an on-site premise layout audit or certification quote.</p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={modalData.name}
                      onChange={handleModalInputChange}
                      placeholder="Dr. / Eng. / Mr. / Ms."
                      className="w-full rounded-md border border-gray-200 p-2.5 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Corporate Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={modalData.email}
                      onChange={handleModalInputChange}
                      placeholder="you@corporation.com"
                      className="w-full rounded-md border border-gray-200 p-2.5 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={modalData.phone}
                      onChange={handleModalInputChange}
                      placeholder="+20 1xx xxxx xxx"
                      className="w-full rounded-md border border-gray-200 p-2.5 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">AHDO Division Needed</label>
                    <select
                      name="division"
                      value={modalData.division}
                      onChange={handleModalInputChange}
                      className="w-full rounded-md border border-gray-200 p-2.5 focus:border-emerald-500 focus:outline-none"
                    >
                      <option value="Food Safety & Hygiene (FS&H)">Food Safety & Hygiene (FS&H)</option>
                      <option value="AHDO Development Academy (ADA)">AHDO Development Academy (ADA)</option>
                      <option value="Integrated Pest Management (IPM)">Integrated Pest Management (IPM)</option>
                      <option value="Agriculture, Environment & Sustainability (AES)">Environmental Compliance (AES)</option>
                      <option value="Tankoil Inspection & Testing">Tankoil Testing & Calibration</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Scope description (optional)</label>
                    <textarea
                      name="scope"
                      rows={3}
                      value={modalData.scope}
                      onChange={handleModalInputChange}
                      placeholder="Describe your facilities, size, and timeline..."
                      className="w-full rounded-md border border-gray-200 p-2.5 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-emerald-600 py-3 text-xs font-semibold text-white hover:bg-emerald-700 shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <PhoneCall className="h-4 w-4" />
                  Schedule Authorized Call
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
