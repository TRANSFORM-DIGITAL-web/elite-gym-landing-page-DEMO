import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Dumbbell, Phone, Clock, User, CheckCircle2, Ticket, Award } from "lucide-react";
import { LeadSubmission } from "../types";

export default function FreeTrialForm() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [fitnessGoal, setFitnessGoal] = useState("Weight Loss");
  const [preferredTime, setPreferredTime] = useState("Morning (6 AM - 11 AM)");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) {
      alert("Please provide name and contact number.");
      return;
    }
    setLoading(true);

    const newLead: LeadSubmission = {
      id: Date.now().toString(),
      name,
      mobile,
      fitnessGoal,
      preferredTime,
      timestamp: new Date().toISOString(),
    };

    // Save lead to local storage
    const stored = JSON.parse(localStorage.getItem("elite_gym_leads") || "[]");
    localStorage.setItem("elite_gym_leads", JSON.stringify([newLead, ...stored]));
    
    // Dispatch event
    window.dispatchEvent(new Event("elite_leads_updated"));

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setName("");
    setMobile("");
    setFitnessGoal("Weight Loss");
    setPreferredTime("Morning (6 AM - 11 AM)");
    setSuccess(false);
  };

  return (
    <section id="free-trial" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute top-[40%] right-0 h-96 w-96 rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-0 h-96 w-96 rounded-full bg-brand-gold-dark/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main interactive grid splitting promo and form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#0a0a0a] border border-brand-gold/15 rounded-none p-6 md:p-12 backdrop-blur-sm">
          
          {/* Column Left: High Converting copywriting text (5-cols) */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1.5 rounded-none border border-brand-gold/30 bg-brand-gold/10 px-3.5 py-1 text-[10px] font-mono tracking-widest text-brand-gold uppercase font-bold">
              <Ticket className="h-3.5 w-3.5" /> COMPLIMENTARY VIP PASS
            </span>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-[0.85]">
              Start Your <br />
              <span className="text-outline-gold block mt-2">Fitness Journey</span> <br />
              Today.
            </h2>

            <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed italic">
              Activate your unlimited complimentary guest pass now. No payment cards, no contractual bindings, and zero pressure. Train, sweat, explore the club facilities, and review our state-certified personal trainers for 3 full days.
            </p>

            {/* List of benefits inside */}
            <div className="space-y-3 pt-2 text-[10px] md:text-xs text-gray-400 font-mono uppercase tracking-wider font-bold">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 bg-brand-gold" />
                <p>3-Day VIP RFID Gym Door Band</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 bg-brand-gold" />
                <p>Personal Coach Custom Screening Session</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 bg-brand-gold" />
                <p>Unlimited Toning Cardio and Boxing Access</p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-brand-gold/10">
              <Award className="h-8 w-8 text-brand-gold" />
              <div>
                <p className="text-xs font-black text-white uppercase tracking-widest">100% Secure & Private</p>
                <p className="text-[10px] text-gray-500">Your details are only used for booking confirmation.</p>
              </div>
            </div>
          </div>

          {/* Column Right: Elegant Golden-framed submission form (7-cols) */}
          <div className="lg:col-span-7 bg-[#050505] p-6 md:p-10 rounded-none border border-brand-gold/25 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-brand-gold" />
            
            <AnimatePresence mode="wait">
              {!success ? (
                <motion.div
                  key="form_body"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className="font-display font-black text-xl md:text-2xl text-white uppercase tracking-tight mb-6">
                    Fill Out Your <span className="text-brand-gold">VIP Registration</span>
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Name */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                          Full Name
                        </label>
                        <div className="relative">
                          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <User className="h-4 w-4 text-brand-gold/60" />
                          </div>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="JOHN DOE"
                            className="w-full rounded-none border border-brand-gold/25 bg-black py-2.5 pl-10 pr-3 text-xs text-white uppercase tracking-widest placeholder-gray-600 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                          />
                        </div>
                      </div>

                      {/* Mobile */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                          Mobile Number
                        </label>
                        <div className="relative">
                          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <Phone className="h-4 w-4 text-brand-gold/60" />
                          </div>
                          <input
                            type="tel"
                            required
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            placeholder="MOBILE NUMBER"
                            className="w-full rounded-none border border-brand-gold/25 bg-black py-2.5 pl-10 pr-3 text-xs text-white uppercase tracking-widest placeholder-gray-600 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                          />
                        </div>
                      </div>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Goal */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                          Fitness Goal
                        </label>
                        <select
                          value={fitnessGoal}
                          onChange={(e) => setFitnessGoal(e.target.value)}
                          className="w-full rounded-none border border-brand-gold/25 bg-black py-2.5 px-3 text-xs text-gray-300 uppercase tracking-widest focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                        >
                          <option value="Weight Loss">Weight Loss & Fat Burning</option>
                          <option value="Muscle Gain">Muscle Gain & Strength</option>
                          <option value="Personal Training">Elite Personal Training</option>
                          <option value="Group Classes">Group Fitness & HIIT</option>
                        </select>
                      </div>

                      {/* Training Slot */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                          Preferred Time Slot
                        </label>
                        <div className="relative">
                          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <Clock className="h-4 w-4 text-brand-gold/60" />
                          </div>
                          <select
                            value={preferredTime}
                            onChange={(e) => setPreferredTime(e.target.value)}
                            className="w-full rounded-none border border-brand-gold/25 bg-black py-2.5 pl-10 pr-3 text-xs text-gray-300 uppercase tracking-widest focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                          >
                            <option value="Morning (6 AM - 11 AM)">Morning (6 AM - 11 AM)</option>
                            <option value="Afternoon (11 AM - 4 PM)">Afternoon (11 AM - 4 PM)</option>
                            <option value="Evening (4 PM - 10 PM)">Evening (4 PM - 10 PM)</option>
                          </select>
                        </div>
                      </div>

                    </div>

                    <p className="text-[9px] uppercase tracking-wider text-gray-500 text-center leading-relaxed py-1 font-bold">
                      *By registering, you authorise VIP club support to generate your guest access credentials and coordinate your 1:1 induction call.
                    </p>

                    <button
                      type="submit"
                      disabled={loading}
                      className="group relative flex w-full items-center justify-center rounded-none bg-brand-gold py-4 px-6 text-xs font-black text-black transition-all hover:bg-white duration-300 disabled:opacity-50 font-display uppercase tracking-widest cursor-pointer"
                    >
                      {loading ? (
                        <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent" />
                      ) : (
                        "Generate My Gold Guest Pass"
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success_body"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-none bg-brand-gold/10 border border-brand-gold text-brand-gold">
                    <CheckCircle2 className="h-10 w-10 animate-bounce" />
                  </div>
                  
                  <h3 className="mt-6 font-display text-2xl font-black text-white uppercase tracking-wider">
                    Guest Pass <span className="text-brand-gold">Activated!</span>
                  </h3>
                  
                  <p className="mt-3 text-xs md:text-sm text-gray-400 italic">
                    Excellent, <span className="text-brand-gold font-bold">{name}</span>! Your name has been put on our VIP lobby entry manifest.
                  </p>

                  <div className="my-6 rounded-none border border-brand-gold/25 bg-black p-5 text-left max-w-sm mx-auto">
                    <p className="text-[10px] text-brand-gold font-mono uppercase tracking-widest font-black mb-2">Guest manifest listing:</p>
                    <div className="space-y-1 text-2xs text-gray-350 font-mono uppercase tracking-widest font-bold">
                      <p><span className="text-gray-550">ID Reference:</span> EG-LEAD-{Date.now().toString().substring(8)}</p>
                      <p><span className="text-gray-550">Preferred Slot:</span> {preferredTime}</p>
                      <p><span className="text-gray-550">Training Metric:</span> {fitnessGoal}</p>
                      <p><span className="text-gray-550">Guest Register Code:</span> <span className="text-brand-gold">ACTIVE_RFID_3D</span></p>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 max-w-sm mx-auto">
                    An Elite representative will text you right away on <span className="text-white font-semibold">{mobile}</span> to align your coach assignment. Walk-ins are welcome from 6 AM with this listing visible. See you at the club!
                  </p>

                  <button
                    onClick={handleReset}
                    className="mt-6 rounded-none border border-brand-gold/40 hover:bg-brand-gold text-[#d4af37] hover:text-black hover:border-brand-gold text-xs font-semibold uppercase tracking-widest py-3.5 px-6 transition-all duration-200 cursor-pointer"
                  >
                    Submit Another Booking
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
