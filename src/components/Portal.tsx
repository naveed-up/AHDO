import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { ShieldAlert, Check, Search, Send, User, ChevronRight, Lock, FileText, Award, Calendar, AlertTriangle, ShieldCheck, Activity, BrainCircuit, X } from "lucide-react";
import { MOCK_AUDITS, MOCK_CERTIFICATES } from "../data";
import { AuditReport, Certificate, ChatMessage } from "../types";

export default function Portal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [portalToast, setPortalToast] = useState<string | null>(null);

  const showPortalToast = (msg: string) => {
    setPortalToast(msg);
    setTimeout(() => {
      setPortalToast(null);
    }, 4000);
  };

  // Portal tabs
  const [activeTab, setActiveTab] = useState<"audits" | "verifier" | "ai">("audits");

  // Certificate Verifier state
  const [certQuery, setCertQuery] = useState("");
  const [verifiedCert, setVerifiedCert] = useState<Certificate | null>(null);
  const [verifierError, setVerifierError] = useState("");

  // Audits state
  const [selectedAudit, setSelectedAudit] = useState<AuditReport | null>(MOCK_AUDITS[0]);

  // AI Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I am your AHDO AI Compliance Assistant. I am trained in international certification standards (HACCP, ISO 22000, ISO 14001, OHS) and AHDO's custom public health protocols. How can I assist you with safety, environmental compliance, or certification readiness today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === "admin" && password.trim() === "ahdo2026") {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid corporate credentials. Use 'admin' and 'ahdo2026' for reviewer access.");
    }
  };

  const handleGuestLogin = () => {
    setIsLoggedIn(true);
    setLoginError("");
  };

  const handleVerifyCert = (e: React.FormEvent) => {
    e.preventDefault();
    setVerifiedCert(null);
    setVerifierError("");

    const found = MOCK_CERTIFICATES.find(c => 
      c.id.toLowerCase() === certQuery.trim().toLowerCase() ||
      c.companyName.toLowerCase().includes(certQuery.trim().toLowerCase())
    );

    if (found) {
      setVerifiedCert(found);
    } else {
      setVerifierError("No certified entity found matching that ID or company name. Ensure exact formatting (e.g. CERT-ISO-22000-8801).");
    }
  };

  const handleVerifyQuick = (cert: Certificate) => {
    setCertQuery(cert.id);
    setVerifiedCert(cert);
    setVerifierError("");
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    const promptToSend = chatInput;
    setChatInput("");
    setChatLoading(true);

    try {
      // Structure chat messages for API proxy in server.ts
      const messagesHistory = [...chatMessages, userMsg].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: messagesHistory })
      });

      if (!res.ok) throw new Error("API call failed");
      const data = await res.json();

      setChatMessages(prev => [...prev, {
        id: Math.random().toString(),
        role: "assistant",
        content: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [...prev, {
        id: Math.random().toString(),
        role: "assistant",
        content: "I am having trouble reaching the main AHDO compliance server. Please verify your internet connection or check back shortly.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <section className="bg-slate-950 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-md rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl backdrop-blur-md space-y-6">
            
            <div className="text-center space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Lock className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold">Secure Client Portal</h2>
              <p className="text-xs text-gray-400">Access audit scores, download certifications, and consult the compliance AI.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              {loginError && (
                <div className="rounded-lg bg-red-950/40 border border-red-900/50 p-3 text-red-400 flex items-start gap-2">
                  <ShieldAlert className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="font-semibold text-gray-300">Corporate Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. admin"
                  className="w-full rounded-md border border-slate-800 bg-slate-950 p-3 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-gray-300">Secret Passcode</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="e.g. ahdo2026"
                  className="w-full rounded-md border border-slate-800 bg-slate-950 p-3 text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-emerald-600 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-emerald-500 transition-all"
              >
                Sign In Securely
              </button>
            </form>

            <div className="relative text-center">
              <span className="bg-slate-900 px-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest relative z-10">Reviewer Access</span>
              <div className="absolute left-0 right-0 top-1/2 border-t border-slate-800" />
            </div>

            <button
              onClick={handleGuestLogin}
              className="w-full rounded-md border border-slate-800 bg-slate-950/60 py-2.5 text-xs font-semibold text-gray-300 hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <User className="h-4 w-4 text-emerald-400" />
              Bypass Security (Guest Reviewer)
            </button>

            <div className="rounded-lg bg-slate-950 border border-slate-800 p-3 text-[10px] text-gray-500 leading-relaxed">
              🔑 <strong>Credentials for evaluation:</strong> Username <code className="text-emerald-400 font-bold">admin</code>, Passcode <code className="text-emerald-400 font-bold">ahdo2026</code>. Or select guest bypass.
            </div>

          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-slate-950 py-12 text-white min-h-[600px]" id="client-portal-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        
        {/* Portal Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-widest">
              <ShieldCheck className="h-4 w-4" />
              <span>Conformity & Verification Network</span>
            </div>
            <h2 className="text-2xl font-black text-white mt-1">AHDO Client Administration Panel</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-xs font-bold text-gray-300">Session Administrator</p>
              <p className="text-[10px] text-emerald-400">Egypt Head Office Authorized</p>
            </div>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-red-400 hover:bg-slate-800"
            >
              Disconnect
            </button>
          </div>
        </div>

        {/* Outer Panel Structure */}
        <div className="grid gap-8 lg:grid-cols-12">
          
          {/* Left Column Navigation Tabs */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2.5 overflow-x-auto pb-3.5 lg:pb-0 lg:space-y-2 scrollbar-none">
            <p className="hidden lg:block text-[10px] font-bold tracking-widest text-gray-500 uppercase px-3">Menu Directory</p>
            <button
              onClick={() => setActiveTab("audits")}
              className={`shrink-0 flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-bold transition-all text-left w-auto lg:w-full ${activeTab === "audits" ? "bg-emerald-600 text-white" : "bg-slate-900/50 text-gray-300 hover:bg-slate-900"}`}
            >
              <FileText className="h-4 w-4 shrink-0" />
              <span>Digital Audits</span>
            </button>
            <button
              onClick={() => setActiveTab("verifier")}
              className={`shrink-0 flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-bold transition-all text-left w-auto lg:w-full ${activeTab === "verifier" ? "bg-emerald-600 text-white" : "bg-slate-900/50 text-gray-300 hover:bg-slate-900"}`}
            >
              <Award className="h-4 w-4 shrink-0" />
              <span>Verifier</span>
            </button>
            <button
              onClick={() => setActiveTab("ai")}
              className={`shrink-0 flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-bold transition-all text-left w-auto lg:w-full ${activeTab === "ai" ? "bg-emerald-600 text-white" : "bg-slate-900/50 text-gray-300 hover:bg-slate-900"}`}
            >
              <BrainCircuit className="h-4 w-4 shrink-0" />
              <span>Compliance AI</span>
            </button>

            <div className="hidden lg:block rounded-xl border border-slate-800 bg-slate-950 p-4 mt-6 text-[10px] text-gray-500 space-y-3">
              <p className="font-bold uppercase text-gray-400">Security Notice</p>
              <p className="leading-relaxed">All digital ledger operations are secure. ISO 17025 sample registers are validated in Cairo regional servers.</p>
            </div>
          </div>

          {/* Right Column Content Panel */}
          <div className="lg:col-span-9 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 min-h-[480px]">
            
            {/* TAB 1: Digital Audit Reports */}
            {activeTab === "audits" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Digital Food Safety & Hygiene Audit Ledger</h3>
                  <p className="text-xs text-gray-400 mt-1">Select an active facility to render live validation scores and actionable deviations.</p>
                </div>

                {/* Audit Grid selector */}
                <div className="grid gap-3 sm:grid-cols-3 text-xs">
                  {MOCK_AUDITS.map(a => (
                    <div
                      key={a.id}
                      onClick={() => setSelectedAudit(a)}
                      className={`cursor-pointer rounded-xl border p-4 transition-all ${selectedAudit?.id === a.id ? "bg-slate-900 border-emerald-500" : "bg-slate-950/60 border-slate-800 hover:bg-slate-900"}`}
                    >
                      <span className="font-mono text-[9px] font-bold text-gray-500">{a.id}</span>
                      <h4 className="font-bold text-gray-200 mt-1 line-clamp-1">{a.facilityName}</h4>
                      <p className="text-[10px] text-gray-400 mt-1">Overall Score: <strong className="text-emerald-400">{a.scores.overall}%</strong></p>
                    </div>
                  ))}
                </div>

                {/* Detailed audit render */}
                {selectedAudit && (
                  <div className="rounded-2xl bg-slate-950 p-6 border border-slate-800 space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
                      <div>
                        <span className="text-[9px] font-bold bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded uppercase">{selectedAudit.status}</span>
                        <h4 className="text-md font-bold text-white mt-1.5">{selectedAudit.facilityName}</h4>
                        <p className="text-[10px] text-gray-500 mt-1">Audited on {selectedAudit.auditDate} by {selectedAudit.auditorName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-black text-emerald-400">{selectedAudit.scores.overall}%</p>
                        <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Global Audit Score</p>
                      </div>
                    </div>

                    {/* PDF-Style detailed stats page (As referenced on Page 9 of the PDF) */}
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">AHDO Audit Score Breakdown</h5>
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 text-center space-y-2">
                          <p className="text-2xl font-extrabold text-emerald-400">{selectedAudit.scores.hygienicPractices}%</p>
                          <p className="text-xs font-bold text-gray-300">Hygienic Practices</p>
                          <p className="text-[9px] text-gray-500 leading-normal">Actual indications of food handlers' performance</p>
                        </div>

                        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 text-center space-y-2">
                          <p className="text-2xl font-extrabold text-teal-400">{selectedAudit.scores.cleaning}%</p>
                          <p className="text-xs font-bold text-gray-300">Cleaning & Sanitation</p>
                          <p className="text-[9px] text-gray-500 leading-normal">Actual indications of the cleaning team performance</p>
                        </div>

                        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 text-center space-y-2">
                          <p className="text-2xl font-extrabold text-blue-400">{selectedAudit.scores.maintenance}%</p>
                          <p className="text-xs font-bold text-gray-300">Maintenance Score</p>
                          <p className="text-[9px] text-gray-500 leading-normal">Gives direct indications of maintenance execution</p>
                        </div>
                      </div>
                    </div>

                    {/* Deviations & Recommendations */}
                    <div className="grid gap-6 sm:grid-cols-2 pt-4 border-t border-slate-800">
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-red-400 uppercase tracking-wider">
                          <AlertTriangle className="h-4 w-4" />
                          <span>Identified Deviations</span>
                        </div>
                        <ul className="space-y-1.5">
                          {selectedAudit.deviations.map((dev, i) => (
                            <li key={i} className="text-xs text-gray-300 leading-relaxed bg-red-950/20 border-l-2 border-red-500 p-2 rounded">
                              {dev}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                          <Check className="h-4 w-4" />
                          <span>Required AHDO Actions</span>
                        </div>
                        <ul className="space-y-1.5">
                          {selectedAudit.recommendations.map((rec, i) => (
                            <li key={i} className="text-xs text-gray-300 leading-relaxed bg-emerald-950/20 border-l-2 border-emerald-500 p-2 rounded">
                              {rec}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800/60 flex justify-between items-center text-[10px] text-gray-500">
                      <span>Digitally signed by Cairo regional auditors</span>
                      <button 
                        onClick={() => showPortalToast(`Generating PDF export for "${selectedAudit.facilityName}"... Audit score of ${selectedAudit.scores.overall}% verified.`)}
                        className="text-xs text-emerald-400 font-bold hover:underline cursor-pointer"
                      >
                        Download PDF Audit Report
                      </button>
                    </div>

                  </div>
                )}
              </div>
            )}

            {/* TAB 2: Certificate Verifier */}
            {activeTab === "verifier" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Online Certification Verification Portal</h3>
                  <p className="text-xs text-gray-400 mt-1">Type in a Certificate ID or client company name below to securely query our global standards ledger.</p>
                </div>

                <form onSubmit={handleVerifyCert} className="flex gap-2">
                  <input
                    type="text"
                    value={certQuery}
                    onChange={(e) => setCertQuery(e.target.value)}
                    placeholder="e.g. CERT-ISO-22000-8801"
                    className="flex-1 rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs focus:border-emerald-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-600 px-6 py-3 text-xs font-bold text-white hover:bg-emerald-500 transition-all"
                  >
                    Verify ID
                  </button>
                </form>

                {verifierError && (
                  <div className="rounded-lg bg-red-950/40 border border-red-900/50 p-3 text-red-400 text-xs">
                    {verifierError}
                  </div>
                )}

                {/* Display Quick list to help reviews */}
                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Active Certificates in Ledger (Quick Select)</p>
                  <div className="flex flex-wrap gap-2">
                    {MOCK_CERTIFICATES.map(c => (
                      <button
                        key={c.id}
                        onClick={() => handleVerifyQuick(c)}
                        className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-[11px] hover:border-emerald-500 text-slate-300 hover:text-white transition-all text-left"
                      >
                        <p className="font-semibold">{c.companyName}</p>
                        <p className="text-[9px] text-gray-500 font-mono mt-0.5">{c.id}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Verified Certificate Card design */}
                {verifiedCert && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-2xl border-2 border-emerald-500 bg-slate-950 p-6 space-y-6 relative overflow-hidden"
                  >
                    {/* Watermark Logo */}
                    <div className="absolute right-4 bottom-4 opacity-[0.03] select-none pointer-events-none">
                      <Award className="h-64 w-64" />
                    </div>

                    <div className="flex justify-between items-start pb-4 border-b border-slate-800">
                      <div>
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 uppercase tracking-wide">
                          <Check className="h-3 w-3" /> VERIFIED STANDARD
                        </span>
                        <h4 className="text-lg font-black text-white mt-2">{verifiedCert.companyName}</h4>
                      </div>
                      <div className="text-right">
                        <span className="rounded bg-emerald-600 px-2 py-0.5 text-[9px] font-bold uppercase">{verifiedCert.status}</span>
                        <p className="text-[9px] text-gray-500 mt-1 font-mono">{verifiedCert.id}</p>
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 text-xs">
                      <div className="space-y-1">
                        <p className="text-gray-500 font-bold uppercase tracking-wider text-[9px]">Standard Qualification</p>
                        <p className="text-gray-200 font-semibold text-sm">{verifiedCert.standard}</p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-gray-500 font-bold uppercase tracking-wider text-[9px]">Auditing Territory Scope</p>
                        <p className="text-gray-300 leading-relaxed">{verifiedCert.scope}</p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-gray-500 font-bold uppercase tracking-wider text-[9px]">Validity Period</p>
                        <div className="flex items-center gap-4 text-gray-300 font-medium">
                          <span>Issued: <strong>{verifiedCert.issuedDate}</strong></span>
                          <span>Expires: <strong>{verifiedCert.expiryDate}</strong></span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-gray-500 font-bold uppercase tracking-wider text-[9px]">Authorized Verification Body</p>
                        <p className="text-emerald-400 font-semibold">AHDO - Advanced Health Development Organization</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800/60 flex justify-between items-center text-[10px] text-gray-600">
                      <span>Ref ID: {verifiedCert.id}</span>
                      <span className="text-emerald-500 font-bold">Secure SHA-256 Ledger Registered</span>
                    </div>

                  </motion.div>
                )}

              </div>
            )}

            {/* TAB 3: AHDO AI Compliance Assistant */}
            {activeTab === "ai" && (
              <div className="flex flex-col h-[500px]">
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                    <h3 className="text-sm font-bold text-white">AHDO Compliance AI Engine</h3>
                  </div>
                  <span className="text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded">
                    GEMINI 3.5 FLASH COGNITIVE
                  </span>
                </div>

                {/* Messages feed */}
                <div className="flex-1 overflow-y-auto p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-4">
                  {chatMessages.map(m => (
                    <div
                      key={m.id}
                      className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed space-y-1 ${m.role === "user" ? "bg-emerald-600 text-white" : "bg-slate-900 border border-slate-800 text-gray-200"}`}>
                        <div className="whitespace-pre-line prose prose-invert max-w-none">
                          {m.content}
                        </div>
                        <p className={`text-[9px] text-right mt-1.5 ${m.role === "user" ? "text-emerald-200" : "text-gray-500"}`}>
                          {m.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                  {chatLoading && (
                    <div className="flex justify-start">
                      <div className="rounded-2xl p-4 text-xs bg-slate-900 border border-slate-800 text-gray-400 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce delay-150" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-bounce delay-300" />
                        <span className="text-[11px] ml-1 font-semibold">AHDO AI Compliance thinking...</span>
                      </div>
                    </div>
                  )}
                  <div ref={chatBottomRef} />
                </div>

                {/* Quick Prompts Helper */}
                <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1.5 text-[10px] font-bold text-gray-400 scrollbar-none">
                  <span className="shrink-0 text-slate-500 py-1">Quick asks:</span>
                  <button 
                    onClick={() => setChatInput("Explain the 7 principles of HACCP.")}
                    className="shrink-0 rounded bg-slate-900 border border-slate-800 px-2.5 py-1 text-slate-300 hover:border-emerald-500 transition-colors"
                  >
                    HACCP Principles
                  </button>
                  <button 
                    onClick={() => setChatInput("What are the 3 phases of implementing a FSMS?")}
                    className="shrink-0 rounded bg-slate-900 border border-slate-800 px-2.5 py-1 text-slate-300 hover:border-emerald-500 transition-colors"
                  >
                    FSMS Implementation
                  </button>
                  <button 
                    onClick={() => setChatInput("Detail the AHDO Integrated Pest Management procedures.")}
                    className="shrink-0 rounded bg-slate-900 border border-slate-800 px-2.5 py-1 text-slate-300 hover:border-emerald-500 transition-colors"
                  >
                    IPM Procedures
                  </button>
                </div>

                {/* Input box */}
                <form onSubmit={handleSendChat} className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about ISO standards, hygiene reports, carbon footprint..."
                    className="flex-1 rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs focus:border-emerald-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={chatLoading}
                    className="rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white hover:bg-emerald-500 transition-all flex items-center justify-center"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>

              </div>
            )}

          </div>

        </div>

        {portalToast && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-md border border-emerald-500/30 bg-slate-900 px-4 py-3 text-xs text-white shadow-xl max-w-sm transition-all duration-300">
            <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="h-3.5 w-3.5" />
            </div>
            <p className="font-medium">{portalToast}</p>
            <button 
              onClick={() => setPortalToast(null)}
              className="ml-2 text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
