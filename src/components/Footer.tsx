import { ShieldCheck, Mail, Phone, Landmark } from "lucide-react";

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-gray-400 py-16" id="footer-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
        
        {/* Main Grid split */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          
          {/* Logo & Slogan Column */}
          <div className="lg:col-span-4 space-y-4">
            <div 
              onClick={() => onNavigate("home")}
              className="flex cursor-pointer items-center gap-3 select-none text-white"
            >
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 shadow-sm">
                <ShieldCheck className="h-6 w-6 text-slate-950" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight">ahdo</span>
                <p className="text-[8px] font-bold tracking-widest text-emerald-400 uppercase">Advanced Health Development</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              AHDO is an international leader in public health, food hygiene audits, environmental compliance reporting, and global conformity certification. Present in 6 countries around the Middle East and Africa, we safeguard lives and enable sustainable trade.
            </p>
          </div>

          {/* Quick links columns */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Divisions</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate("services")} className="hover:text-emerald-400 transition-colors text-left">
                  Food Safety (FS&H)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("services")} className="hover:text-emerald-400 transition-colors text-left">
                  Development Academy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("services")} className="hover:text-emerald-400 transition-colors text-left">
                  Pest Management (IPM)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("services")} className="hover:text-emerald-400 transition-colors text-left">
                  Environmental (AES)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("services")} className="hover:text-emerald-400 transition-colors text-left">
                  Tankoil Inspection
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Sectors served</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate("industries")} className="hover:text-emerald-400 transition-colors text-left">
                  Food Manufacturing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("industries")} className="hover:text-emerald-400 transition-colors text-left">
                  Hospitality & Hotels
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("industries")} className="hover:text-emerald-400 transition-colors text-left">
                  Pathogen Infection Control
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("industries")} className="hover:text-emerald-400 transition-colors text-left">
                  Petrochemical Refineries
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4 text-xs">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Cairo Main Office</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-start gap-2">
                <Landmark className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Villa 45, 270 St, New Maadi, 11742, Cairo, Egypt.</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Main Office Line: +2 02 27041229</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Enquiries: info@ahdo.co</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright and compliance links */}
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {currentYear} AHDO (Advanced Health Development Organization). All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-gray-400 cursor-pointer">AHDO Integrated Quality Framework</span>
            <span className="hover:text-gray-400 cursor-pointer">Security Regulations Ledger</span>
            <span className="hover:text-gray-400 cursor-pointer">GRI Disclosure Status</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
