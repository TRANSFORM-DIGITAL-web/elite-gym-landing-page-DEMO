import React, { useState, useEffect } from "react";
import { Dumbbell, Phone, Mail, MapPin, Key, X, Trash2, Calendar, MessageSquare, BarChart2, PlusCircle, Check } from "lucide-react";
import { LeadSubmission } from "../types";

export default function Footer() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [isAuthorized, setIsAuthorized] = useState<boolean>(() => {
    return sessionStorage.getItem("elite_crm_is_authorized") === "true";
  });
  const [passcodeInput, setPasscodeInput] = useState("");
  const [authError, setAuthError] = useState("");

  // Function to load leads from localStorage
  const loadLeads = () => {
    const list = JSON.parse(localStorage.getItem("elite_gym_leads") || "[]");
    setLeads(list);
  };

  const handleVerifyPasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput.trim() === "2026" || passcodeInput.trim().toUpperCase() === "ELITE") {
      setIsAuthorized(true);
      sessionStorage.setItem("elite_crm_is_authorized", "true");
      setAuthError("");
      setPasscodeInput("");
    } else {
      setAuthError("INCORRECT PASSCODE. ACCESS DENIED.");
      setTimeout(() => setAuthError(""), 3000);
    }
  };

  const handleLogoutAdmin = () => {
    setIsAuthorized(false);
    sessionStorage.removeItem("elite_crm_is_authorized");
  };

  useEffect(() => {
    // Listen for custom lead events or periodic check
    window.addEventListener("elite_leads_updated", loadLeads);
    loadLeads();
    return () => {
      window.removeEventListener("elite_leads_updated", loadLeads);
    };
  }, []);

  const handleClearLeads = () => {
    if (confirm("Are you sure you want to delete all lead submissions? This action cannot be undone.")) {
      localStorage.removeItem("elite_gym_leads");
      setLeads([]);
      window.dispatchEvent(new Event("elite_leads_updated"));
    }
  };

  const handleDeleteIndividualLead = (id: string) => {
    const list = JSON.parse(localStorage.getItem("elite_gym_leads") || "[]");
    const updated = list.filter((l: LeadSubmission) => l.id !== id);
    localStorage.setItem("elite_gym_leads", JSON.stringify(updated));
    setLeads(updated);
    window.dispatchEvent(new Event("elite_leads_updated"));
  };

  const handleSeedLeads = () => {
    const backupIndianLeads: LeadSubmission[] = [
      {
        id: "demo_1",
        name: "Sandeep Sharma",
        mobile: "+919811122233",
        fitnessGoal: "Muscle Gain",
        preferredTime: "Morning (6 AM - 11 AM)",
        timestamp: new Date().toISOString(),
      },
      {
        id: "demo_2",
        name: "Sneha Iyer",
        mobile: "+919822233344",
        fitnessGoal: "Weight Loss",
        preferredTime: "Evening (4 PM - 10 PM)",
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: "demo_3",
        name: "Priyanshu Patel",
        mobile: "+919833344455",
        fitnessGoal: "Personal Training",
        preferredTime: "Morning (6 AM - 11 AM)",
        timestamp: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: "demo_4",
        name: "Ananya Rao",
        mobile: "+919844455566",
        fitnessGoal: "Group Classes",
        preferredTime: "Evening (4 PM - 10 PM)",
        timestamp: new Date(Date.now() - 14400000).toISOString(),
      },
      {
        id: "demo_5",
        name: "Rajesh Kumar",
        mobile: "+919855566677",
        fitnessGoal: "Muscle Gain",
        preferredTime: "Afternoon (11 AM - 4 PM)",
        timestamp: new Date(Date.now() - 86450000).toISOString(),
      }
    ];

    const existing = JSON.parse(localStorage.getItem("elite_gym_leads") || "[]");
    // Filter out existing demo items to prevent duplicates
    const filtered = existing.filter((l: LeadSubmission) => !l.id.startsWith("demo_"));
    const updated = [...backupIndianLeads, ...filtered];
    localStorage.setItem("elite_gym_leads", JSON.stringify(updated));
    setLeads(updated);
    window.dispatchEvent(new Event("elite_leads_updated"));
  };

  const handleOpenAdmin = () => {
    loadLeads();
    setIsAdminOpen(true);
  };

  return (
    <footer className="relative bg-black border-t border-gray-900 pt-16 pb-12 overflow-hidden">
      {/* Footer Top */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gold p-0.5 shadow-md">
                <Dumbbell className="h-4.5 w-4.5 text-black" />
              </div>
              <span className="font-display font-medium text-lg text-white uppercase tracking-wider">
                ELITE<span className="text-brand-gold">GYM</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed font-light">
              We are a premier luxury fitness network operating worldwide. Dedicated to optimizing strength training, healthy routines, and high-converting weight loss transformations.
            </p>
            {/* Social media icons links */}
            <div className="flex gap-4 pt-2">
              {["instagram", "facebook", "youtube", "tiktok"].map((social) => (
                <a
                  key={social}
                  href={`https://${social}.com/elitegym`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-brand-gold text-xs font-mono uppercase tracking-widest transition-colors"
                >
                  {social.substring(0, 4)}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Fast Navigation */}
          <div>
            <h4 className="font-display font-bold text-xs text-brand-gold uppercase tracking-widest mb-4">
              Club Sections
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              {[
                { label: "Elite Philosophy", id: "why-choose-us" },
                { label: "Pricing Membership", id: "pricing" },
                { label: "Certified Trainers", id: "trainers" },
                { label: "Proven Achievements", id: "transformations" },
                { label: "Timetable Schedule", id: "schedule" }
              ].map((nav, i) => (
                <li key={i}>
                  <a href={`#${nav.id}`} className="hover:text-white transition-colors duration-200">
                    {nav.label}
                  </a>
                </li>
              ))}
              <li className="pt-2.5 border-t border-brand-gold/15 mt-2.5">
                <button
                  onClick={handleOpenAdmin}
                  className="text-left font-mono text-[10px] font-bold uppercase tracking-widest text-brand-gold hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Key className="h-3.5 w-3.5 shrink-0 animate-pulse text-brand-gold" />
                  <span>🔑 Staff Lead Desk</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Hours & Support */}
          <div>
            <h4 className="font-display font-bold text-xs text-brand-gold uppercase tracking-widest mb-4">
              Timings Desk
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-mono">
              <li>Mon - Fri: 05:00 AM - 11:00 PM</li>
              <li>Sat - Sun: 07:00 AM - 07:00 PM</li>
              <li className="text-brand-gold font-semibold">RFID Access: 24/7 Hours Daily</li>
            </ul>
          </div>

          {/* Col 4: Reach Out contact parameters */}
          <div>
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-widest mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-3.5 text-xs text-gray-400 font-light">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-gold/60 shrink-0" />
                <span>Bandra-Kurla Complex (BKC), Mumbai, MH</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-gold/60 shrink-0" />
                <a href="tel:+919820012345" className="hover:text-white">+91 98200 12345</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-gold/60 shrink-0" />
                <a href="mailto:membership@elitegym.in" className="hover:text-white font-mono">membership@elitegym.in</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom copyright with HIDDEN admin Leads link */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-[10px] text-gray-600 font-mono">
            &copy; {new Date().getFullYear()} Elite Gym Ltd. All Rights Reserved. Crafted for high-conversions.
          </p>
          
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-gray-650 font-mono">Elite Systems</span>
            {/* Secret key icon to review recorded lead trials */}
            <button
              onClick={handleOpenAdmin}
              className="text-gray-700 hover:text-brand-gold hover:scale-105 transition-all p-1"
              aria-label="View Recorded Leads Database"
              title="Leads Inbox panel (Secured)"
            >
              <Key className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Admin Leads Modal panel overlay popup */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsAdminOpen(false)} className="absolute inset-0 bg-black/95 backdrop-blur-xs" />
          
          {!isAuthorized ? (
            <div className="relative w-full max-w-md overflow-hidden rounded-none border border-brand-gold/30 bg-black p-6 md:p-8 gold-glow z-10 text-center animate-fade-in">
              {/* Header */}
              <div className="flex flex-col items-center gap-3 pb-2">
                <div className="h-12 w-12 border border-brand-gold/20 bg-brand-gold/5 text-brand-gold flex items-center justify-center rounded-none">
                  <Key className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-display font-black text-white text-lg md:text-xl tracking-widest uppercase">STAFF GATEWAY</h4>
                  <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest mt-1">RESTRICTED AREA • MEMBERS ONLY</p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleVerifyPasscode} className="mt-6 space-y-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest font-bold">Secure Access Passcode / Code</label>
                  <input
                    type="password"
                    required
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="••••"
                    className="w-full text-center tracking-widest font-serif text-xl h-12 bg-neutral-950 text-white border border-brand-gold/15 focus:border-brand-gold focus:outline-none transition-all placeholder-gray-700 rounded-none font-mono"
                    autoFocus
                  />
                </div>

                {authError ? (
                  <p className="text-[10px] text-red-500 font-mono uppercase tracking-wider animate-bounce">{authError}</p>
                ) : (
                  <p className="text-[9px] text-gray-500 font-mono uppercase tracking-wider italic">
                    Hint: Enter admin code <span className="text-brand-gold font-bold">2026</span> or <span className="text-brand-gold font-bold">ELITE</span> to unlock
                  </p>
                )}

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    type="submit"
                    className="w-full bg-brand-gold hover:bg-white text-black py-3 px-4 text-xs font-black uppercase tracking-widest transition-all duration-300 cursor-pointer"
                  >
                    🔓 UNLOCK DESK
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAdminOpen(false)}
                    className="w-full border border-neutral-850 hover:border-gray-600 text-gray-400 hover:text-white py-2.5 px-4 text-[10px] font-mono uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Go Back To Website
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="relative w-full max-w-4xl overflow-hidden rounded-none border border-brand-gold/30 bg-black p-6 md:p-8 max-h-[90vh] flex flex-col justify-between z-10">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-brand-gold/15 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 border border-brand-gold/20 bg-brand-gold/5 text-brand-gold flex items-center justify-center rounded-none">
                  <Key className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-black text-white text-base md:text-xl tracking-wider uppercase leading-none">LOBBY OPERATIONS & CRM PANEL</h4>
                  <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mt-1">Real-Time Indian Gym Lead Manifest & Analytical Metrics</p>
                </div>
              </div>
              <button
                onClick={() => setIsAdminOpen(false)}
                className="text-gray-400 hover:text-brand-gold hover:rotate-90 transition-all duration-200 p-1 cursor-pointer"
                aria-label="Close"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Split Grid for Analytics & Leads list */}
            <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-y-auto mb-6 pr-1">
              
              {/* Left Column: CRM Analytics & Tools (5-cols) */}
              <div className="lg:col-span-5 space-y-6 border-r-0 lg:border-r lg:border-brand-gold/10 lg:pr-6">
                
                {/* Metric Summary */}
                <div className="bg-[#050505] border border-brand-gold/15 p-4 rounded-none">
                  <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-1">Lead Storage Mode: LOCALSTORAGE</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-white font-display leading-none">{leads.length}</span>
                    <span className="text-xs text-brand-gold uppercase tracking-widest font-mono font-bold">ACTIVE LEADS</span>
                  </div>
                  <p className="text-[10px] text-gray-500 italic mt-2">
                    Leads are persisted inside your client sandbox. Submit bookings anywhere on the page to watch them auto-populate here.
                  </p>
                </div>

                {/* Seeding tools */}
                <div className="bg-brand-gold/5 border border-brand-gold/20 p-4 rounded-none space-y-3">
                  <h5 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-1.5 font-display text-brand-gold">
                    <Check className="h-3.5 w-3.5" />
                    <span>CRM Quick Seeder</span>
                  </h5>
                  <p className="text-[10px] text-gray-400 font-light leading-relaxed">
                    No leads yet? Load our set of 5 pre-populated Indian gym-goers with varying metrics to see the calculations and execute WhatsApp texts instantly.
                  </p>
                  <button
                    onClick={handleSeedLeads}
                    className="w-full text-center bg-brand-gold text-black py-2.5 px-4 text-[10px] font-black uppercase tracking-widest transition-all duration-300 hover:bg-white cursor-pointer"
                  >
                    ⚡ Seed 5 Demo Indian Leads
                  </button>
                </div>

                {/* Live Distribution Charts (Visual progress bars) */}
                <div className="space-y-4">
                  <h5 className="text-[10px] font-mono font-bold text-brand-gold uppercase tracking-widest flex items-center gap-1">
                    <BarChart2 className="h-3.5 w-3.5" />
                    <span>Distribution Analysis</span>
                  </h5>
                  
                  {/* Fitness Goals Split */}
                  <div className="space-y-2 bg-[#050505] p-3 border border-neutral-900">
                    <p className="text-[10px] font-black text-white uppercase tracking-wider">Goal Category Distribution</p>
                    
                    {/* Weight Loss */}
                    <div>
                      <div className="flex justify-between text-[9px] font-mono text-gray-400">
                        <span>WEIGHT LOSS</span>
                        <span>{leads.filter(l => l.fitnessGoal === "Weight Loss").length} leads</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1.5 rounded-none overflow-hidden mt-1">
                        <div 
                          className="bg-brand-gold h-full transition-all duration-500" 
                          style={{ width: `${leads.length > 0 ? (leads.filter(l => l.fitnessGoal === "Weight Loss").length / leads.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>

                    {/* Muscle Gain */}
                    <div>
                      <div className="flex justify-between text-[9px] font-mono text-gray-400">
                        <span>MUSCLE GAIN</span>
                        <span>{leads.filter(l => l.fitnessGoal === "Muscle Gain").length} leads</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1.5 rounded-none overflow-hidden mt-1">
                        <div 
                          className="bg-brand-gold h-full transition-all duration-500" 
                          style={{ width: `${leads.length > 0 ? (leads.filter(l => l.fitnessGoal === "Muscle Gain").length / leads.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>

                    {/* Personal Training */}
                    <div>
                      <div className="flex justify-between text-[9px] font-mono text-gray-400">
                        <span>PERSONAL TRAINING</span>
                        <span>{leads.filter(l => l.fitnessGoal === "Personal Training").length} leads</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1.5 rounded-none overflow-hidden mt-1">
                        <div 
                          className="bg-brand-gold h-full transition-all duration-500" 
                          style={{ width: `${leads.length > 0 ? (leads.filter(l => l.fitnessGoal === "Personal Training").length / leads.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>

                    {/* Group Classes */}
                    <div>
                      <div className="flex justify-between text-[9px] font-mono text-gray-400">
                        <span>GROUP & HIIT CLASSES</span>
                        <span>{leads.filter(l => l.fitnessGoal === "Group Classes").length} leads</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1.5 rounded-none overflow-hidden mt-1">
                        <div 
                          className="bg-brand-gold h-full transition-all duration-500" 
                          style={{ width: `${leads.length > 0 ? (leads.filter(l => l.fitnessGoal === "Group Classes").length / leads.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>

                  </div>

                  {/* Time Slots Breakdown */}
                  <div className="space-y-2 bg-[#050505] p-3 border border-neutral-900">
                    <p className="text-[10px] font-black text-white uppercase tracking-wider">Slot Preference Split</p>
                    
                    {/* Morning */}
                    <div>
                      <div className="flex justify-between text-[9px] font-mono text-gray-400">
                        <span>MORNING (6 AM - 11 AM)</span>
                        <span>{leads.filter(l => l.preferredTime.includes("Morning")).length} leads</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1 rounded-none overflow-hidden mt-1">
                        <div 
                          className="bg-amber-400 h-full transition-all duration-500" 
                          style={{ width: `${leads.length > 0 ? (leads.filter(l => l.preferredTime.includes("Morning")).length / leads.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>

                    {/* Afternoon */}
                    <div>
                      <div className="flex justify-between text-[9px] font-mono text-gray-400">
                        <span>AFTERNOON (11 AM - 4 PM)</span>
                        <span>{leads.filter(l => l.preferredTime.includes("Afternoon")).length} leads</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1 rounded-none overflow-hidden mt-1">
                        <div 
                          className="bg-orange-400 h-full transition-all duration-500" 
                          style={{ width: `${leads.length > 0 ? (leads.filter(l => l.preferredTime.includes("Afternoon")).length / leads.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>

                    {/* Evening */}
                    <div>
                      <div className="flex justify-between text-[9px] font-mono text-gray-400">
                        <span>EVENING (4 PM - 10 PM)</span>
                        <span>{leads.filter(l => l.preferredTime.includes("Evening")).length} leads</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1 rounded-none overflow-hidden mt-1">
                        <div 
                          className="bg-indigo-400 h-full transition-all duration-500" 
                          style={{ width: `${leads.length > 0 ? (leads.filter(l => l.preferredTime.includes("Evening")).length / leads.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>

                  </div>

                </div>

              </div>
              
              {/* Right Column: Lead Entries List (7-cols) */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="space-y-3 overflow-y-auto max-h-[52vh] pr-1">
                  {leads.length > 0 ? (
                    leads.map((lead) => {
                      // Format clean whatsapp number string (removing spaces/pluses)
                      const cleanWaPhone = lead.mobile.replace(/\+/g, "").replace(/\s+/g, "").replace(/-/g, "");
                      // If it doesn't have a country code, default to Indian (+91)
                      const waFormatted = cleanWaPhone.length === 10 ? `91${cleanWaPhone}` : cleanWaPhone;
                      
                      const templateText = `Namaste ${lead.name} ji! Deepesh from Elite Gym BKC Mumbai here. We have put your name on our VIP guest register for the 3-day access pass! Your preferred slot is ${lead.preferredTime} for ${lead.fitnessGoal}. Shall we align your coach assignment for tomorrow morning or evening? Warm regards!`;
                      const waUrl = `https://wa.me/${waFormatted}?text=${encodeURIComponent(templateText)}`;

                      return (
                        <div key={lead.id} className="border border-brand-gold/15 bg-[#080808] p-4 rounded-none hover:border-brand-gold/50 transition-all flex flex-col gap-3">
                          {/* Top Row: Name, Time indicator and Delete action */}
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h5 className="font-display font-black text-white text-base uppercase tracking-tight leading-tight">{lead.name}</h5>
                              <p className="font-mono text-[10px] text-brand-gold font-bold uppercase tracking-wider mt-0.5">Mobile: {lead.mobile}</p>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {lead.id.startsWith("demo_") && (
                                <span className="text-[8px] font-mono bg-[#111] text-brand-gold border border-brand-gold/20 px-1.5 py-0.5 font-bold uppercase tracking-widest">
                                  DEMO DATA
                                </span>
                              )}
                              <button
                                onClick={() => handleDeleteIndividualLead(lead.id)}
                                className="p-1 px-1.5 text-gray-500 hover:text-red-400 border border-brand-gold/10 hover:border-red-500/30 transition-all duration-200 cursor-pointer"
                                title="De-register individual lead"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Mid Row: Preferred slots & fitness targets */}
                          <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-gray-400 border-t border-b border-white/5 py-2 uppercase tracking-wider">
                            <div>
                              <span className="text-gray-600 block text-[8px] font-bold">🎯 SELECTED GOAL</span>
                              <span className="text-white font-bold">{lead.fitnessGoal}</span>
                            </div>
                            <div>
                              <span className="text-gray-600 block text-[8px] font-bold">⏰ TIMING SLOT</span>
                              <span className="text-white font-bold">{lead.preferredTime}</span>
                            </div>
                          </div>

                          {/* Bottom Row: Direct Phone / Call actions */}
                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            {/* Dial button */}
                            <a
                              href={`tel:${lead.mobile}`}
                              className="flex items-center gap-1.5 bg-brand-gold py-2 px-3 text-[10px] font-black text-black uppercase tracking-widest hover:bg-white transition-all duration-200 cursor-pointer"
                            >
                              <Phone className="h-3 w-3" />
                              <span>Call Visitor</span>
                            </a>
                            
                            {/* WhatsApp link with text template template */}
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500 hover:text-black py-2 px-3 text-[10px] font-mono uppercase tracking-widest font-black text-emerald-400 transition-all duration-200 cursor-pointer"
                            >
                              <MessageSquare className="h-3 w-3 text-emerald-400" />
                              <span>WhatsApp</span>
                            </a>

                            <div className="ml-auto text-[8px] text-gray-600 font-mono">
                              Reg Date: {new Date(lead.timestamp).toLocaleDateString("en-IN")}
                            </div>
                          </div>

                        </div>
                      );
                    })
                  ) : (
                    <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-neutral-900 p-6">
                      <div className="h-10 w-10 text-gray-700 border border-neutral-900 rounded-none flex items-center justify-center mb-3">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <p className="text-xs text-gray-500 italic mt-1 max-w-xs font-light">
                        No registrations captured in this preview window yet. Tap "⚡ Seed 5 Demo Indian Leads" to populate instantly, or fill out the Free Trial signup form on the website!
                      </p>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Footer button actions */}
            <div className="border-t border-brand-gold/15 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs text-gray-500 font-bold">MANIFEST SYSTEM V2.4 (ACTIVE)</span>
              </div>
              <div className="flex gap-2.5 w-full sm:w-auto justify-end flex-wrap">
                <button
                  onClick={handleLogoutAdmin}
                  className="rounded-none border border-neutral-800 hover:border-brand-gold bg-transparent hover:text-white py-2.5 px-4 text-[10px] font-black text-gray-400 tracking-widest uppercase transition-all duration-300 cursor-pointer flex items-center gap-1.5"
                  title="Revoke session authority"
                >
                  <span>🔒 Lock Session</span>
                </button>
                <button
                  onClick={handleClearLeads}
                  disabled={leads.length === 0}
                  className="rounded-none border border-red-500/30 hover:border-red-500 bg-red-500/10 hover:bg-red-500 hover:text-black py-2.5 px-5 text-[10px] font-black text-red-400 tracking-widest uppercase transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none cursor-pointer flex items-center gap-1.5"
                >
                  <Trash2 className="h-3.5 w-3.5 shrink-0" />
                  <span>Purge Leads</span>
                </button>
                <button
                  onClick={() => setIsAdminOpen(false)}
                  className="rounded-none bg-brand-gold hover:bg-white text-black py-2.5 px-6 text-[10px] font-black transition-all duration-300 uppercase tracking-widest cursor-pointer"
                >
                  Exit Control Lobby
                </button>
              </div>
            </div>

          </div>
          )}
        </div>
      )}

    </footer>
  );
}
