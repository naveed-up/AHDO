import { useState } from "react";
import { Search, ChevronDown, Menu, X, User, PhoneCall, ShieldCheck, HelpCircle } from "lucide-react";
import { SERVICES, INDUSTRIES } from "../data";

interface HeaderProps {
  activeView: string;
  onNavigate: (view: string) => void;
  onOpenConsultation: () => void;
}

export default function Header({ activeView, onNavigate, onOpenConsultation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"services" | "industries" | null>(null);

  const toggleDropdown = (dropdown: "services" | "industries") => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const handleNavClick = (view: string) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-md transition-all duration-300">
      {/* Top Utility Bar */}
      <div className="hidden bg-slate-900 px-6 py-2 text-xs font-medium text-gray-300 md:block lg:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-6">
            <span>🌍 <strong className="text-white">Global Presence:</strong> Middle East, Africa, Europe</span>
            <span>📞 <strong className="text-white">Cairo Head Office:</strong> +2 02 27041229</span>
            <span>✉️ <strong className="text-white">Email:</strong> info@ahdo.co</span>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => handleNavClick("about")} 
              className="hover:text-white transition-colors"
            >
              Careers Care
            </button>
            <span className="text-gray-600">|</span>
            <div className="flex items-center gap-1 cursor-pointer hover:text-white transition-colors">
              <span>EN</span>
              <ChevronDown className="h-3 w-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="px-6 py-4 lg:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Corporate Logo */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex cursor-pointer items-center gap-2 select-none"
            id="header-logo-container"
          >
            <div className="flex items-center">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 uppercase">ahdo</span>
              <div className="h-2 w-2 bg-emerald-600 rounded-full ml-1" />
            </div>
            <div className="border-l border-gray-200 pl-2">
              <p className="text-[8px] font-extrabold tracking-widest text-slate-500 uppercase leading-none">Advanced Health</p>
              <p className="text-[7px] font-semibold text-emerald-600 uppercase tracking-widest mt-0.5 leading-none">Development</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 font-medium text-[13.5px] text-slate-600">
            <div className="relative">
              <button 
                onClick={() => toggleDropdown("services")}
                onMouseEnter={() => setActiveDropdown("services")}
                className={`flex items-center gap-1 hover:text-emerald-600 transition-colors ${activeView === "services" ? "text-emerald-600" : ""}`}
              >
                Services <ChevronDown className="h-4 w-4" />
              </button>
              {/* Services Mega Dropdown */}
              {activeDropdown === "services" && (
                <div 
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute left-1/2 top-full z-50 mt-2 w-[480px] -translate-x-1/2 rounded-xl border border-gray-150 bg-white p-5 shadow-xl transition-all duration-300"
                >
                  <p className="mb-3 text-[11px] font-bold tracking-wider text-gray-400 uppercase">AHDO Integrated Divisions</p>
                  <div className="grid grid-cols-2 gap-3">
                    {SERVICES.map((s) => (
                      <div 
                        key={s.id}
                        onClick={() => handleNavClick(`services`)}
                        className="group cursor-pointer rounded-lg p-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{s.title}</h4>
                        <p className="mt-0.5 text-[11px] text-gray-500 line-clamp-1">{s.shortDescription}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button 
                onClick={() => toggleDropdown("industries")}
                onMouseEnter={() => setActiveDropdown("industries")}
                className={`flex items-center gap-1 hover:text-emerald-600 transition-colors ${activeView === "industries" ? "text-emerald-600" : ""}`}
              >
                Industries <ChevronDown className="h-4 w-4" />
              </button>
              {/* Industries Dropdown */}
              {activeDropdown === "industries" && (
                <div 
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-xl border border-gray-150 bg-white p-4 shadow-xl transition-all duration-300"
                >
                  <p className="mb-2 text-[11px] font-bold tracking-wider text-gray-400 uppercase">Sectors We Serve</p>
                  <div className="flex flex-col gap-1">
                    {INDUSTRIES.map((ind) => (
                      <div 
                        key={ind.id}
                        onClick={() => handleNavClick("industries")}
                        className="cursor-pointer rounded-lg px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 hover:text-emerald-600 transition-all"
                      >
                        {ind.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => handleNavClick("training")}
              className={`hover:text-emerald-600 transition-colors ${activeView === "training" ? "text-emerald-600" : ""}`}
            >
              Training & Academy
            </button>

            <button 
              onClick={() => handleNavClick("about")}
              className={`hover:text-emerald-600 transition-colors ${activeView === "about" ? "text-emerald-600" : ""}`}
            >
              About
            </button>

            <button 
              onClick={() => handleNavClick("contact")}
              className={`hover:text-emerald-600 transition-colors ${activeView === "contact" ? "text-emerald-600" : ""}`}
            >
              Contact
            </button>

            {/* Secure Portal Link */}
            <button 
              onClick={() => handleNavClick("portal")}
              className={`flex items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-all ${activeView === "portal" ? "border-emerald-600 bg-slate-50 text-emerald-700" : ""}`}
            >
              <User className="h-3.5 w-3.5 text-emerald-600" />
              Secure Client Portal
            </button>
          </nav>

          {/* Desktop Call To Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button 
              onClick={onOpenConsultation}
              className="flex items-center gap-2 rounded-md bg-slate-900 px-4.5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-slate-800 active:scale-95 transition-all"
            >
              <PhoneCall className="h-3.5 w-3.5 text-emerald-400" />
              Get Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <button 
              onClick={() => handleNavClick("portal")}
              className="rounded-lg border border-emerald-600/20 bg-emerald-50 p-2 text-emerald-700"
              title="Client Portal"
            >
              <User className="h-4 w-4" />
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 text-slate-800 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-6 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-4 font-semibold text-[15px] text-slate-800">
            <div className="border-b border-gray-100 pb-2">
              <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Division Services</p>
              <div className="mt-2 grid grid-cols-1 gap-2 pl-2">
                <button 
                  onClick={() => handleNavClick("services")}
                  className="text-left text-xs font-medium text-slate-600 hover:text-emerald-600"
                >
                  View All Services Divisions
                </button>
                {SERVICES.map(s => (
                  <button 
                    key={s.id}
                    onClick={() => handleNavClick("services")}
                    className="text-left text-xs text-slate-500 hover:text-emerald-600"
                  >
                    • {s.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-b border-gray-100 pb-2">
              <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Sectors We Serve</p>
              <div className="mt-2 grid grid-cols-1 gap-2 pl-2">
                <button 
                  onClick={() => handleNavClick("industries")}
                  className="text-left text-xs font-medium text-slate-600 hover:text-emerald-600"
                >
                  View Industries Served
                </button>
              </div>
            </div>

            <button 
              onClick={() => handleNavClick("training")}
              className="text-left hover:text-emerald-600 transition-colors py-1"
            >
              Training & Academy
            </button>

            <button 
              onClick={() => handleNavClick("about")}
              className="text-left hover:text-emerald-600 transition-colors py-1"
            >
              About Corporate
            </button>

            <button 
              onClick={() => handleNavClick("contact")}
              className="text-left hover:text-emerald-600 transition-colors py-1"
            >
              Contact Us
            </button>

            <button 
              onClick={() => handleNavClick("portal")}
              className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700"
            >
              <User className="h-4 w-4" />
              Secure Client Portal Login
            </button>

            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenConsultation(); }}
              className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-700 transition-all"
            >
              <PhoneCall className="h-4 w-4" />
              Request Free Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
