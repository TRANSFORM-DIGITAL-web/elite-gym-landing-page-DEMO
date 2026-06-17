import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Gift, Phone, Clock, User, CheckCircle2, Ticket } from "lucide-react";
import { LeadSubmission } from "../types";

export default function ExitPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [fitnessGoal, setFitnessGoal] = useState("Weight Loss");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if exit popup has already been triggered in this tab session
    const shownSession = sessionStorage.getItem("elite_exit_shown");
    if (shownSession) {
      setHasShown(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger if mouse crosses top of window boundary (clientY < 15) and hasn't shown yet
      if (e.clientY < 15 && !hasShown && !isOpen) {
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem("elite_exit_shown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasShown, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) {
      alert("Please fill out your name and mobile.");
      return;
    }
    setLoading(true);

    const newLead: LeadSubmission = {
      id: "exit-" + Date.now().toString(),
      name,
      mobile,
      fitnessGoal,
      preferredTime: "Evening (4 PM - 10 PM)",
      timestamp: new Date().toISOString(),
    };

    // Stash lead
    const stored = JSON.parse(localStorage.getItem("elite_gym_leads") || "[]");
    localStorage.setItem("elite_gym_leads", JSON.stringify([newLead, ...stored]));
    
    // Dispatch
    window.dispatchEvent(new Event("elite_leads_updated"));

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          
          {/* Dark transparent Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />

          {/* Exit pop Content Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border-2 border-brand-gold bg-luxury-black p-1 gold-glow z-10"
          >
            {/* Top golden gradient strip */}
            <div className="h-2 w-full bg-gradient-to-r from-brand-gold-dark via-brand-gold to-brand-gold-light" />

            {/* Cancel icon */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors duration-200"
              aria-label="Decline promo"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="p-6 md:p-8">
              {!submitted ? (
                <>
                  <div className="text-center mb-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-xs font-mono tracking-widest text-brand-gold uppercase font-bold">
                      <Gift className="h-3.5 w-3.5 animate-bounce" /> Wait! Before You Go
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-black text-white uppercase tracking-tight md:text-3xl">
                      Claim <span className="text-brand-gold">3 Free Passes</span>
                    </h3>
                    <p className="mt-2 text-sm text-gray-400">
                      Don't miss out on your premium transformation. Join today under our special website exit deal — no credit card.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                        Full Name Address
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
                          placeholder="Your Name"
                          className="w-full rounded-lg border border-gray-800 bg-luxury-gray py-2.5 pl-10 pr-3 text-sm text-white placeholder-gray-500 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                        />
                      </div>
                    </div>

                    {/* Mobile */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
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
                          placeholder="Your Phone"
                          className="w-full rounded-lg border border-gray-800 bg-luxury-gray py-2.5 pl-10 pr-3 text-sm text-white placeholder-gray-500 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                        />
                      </div>
                    </div>

                    {/* Goal */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-450 mb-1">
                        Main Focus
                      </label>
                      <select
                        value={fitnessGoal}
                        onChange={(e) => setFitnessGoal(e.target.value)}
                        className="w-full rounded-lg border border-gray-800 bg-luxury-gray py-2.5 px-3 text-sm text-white focus:outline-none focus:border-brand-gold"
                      >
                        <option value="Weight Loss">Weight Loss / Fat Melt</option>
                        <option value="Muscle Gain">Muscle Tone / Heavy Lifts</option>
                        <option value="Personal Training">Elite Coach Session</option>
                        <option value="Group HIIT">Boxing or Group HIIT</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="group relative flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-brand-gold-dark via-brand-gold to-brand-gold-light py-3.5 px-6 text-sm font-bold text-black uppercase tracking-wider font-display hover:brightness-110 active:scale-98 transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {loading ? (
                        <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent" />
                      ) : (
                        "Activate My 3 Secret Passes"
                      )}
                    </button>
                    
                    <p className="text-[9px] text-gray-550 text-center uppercase tracking-wide font-mono mt-2">
                       *Limited to the initial 10 visitor claimers today!
                    </p>
                  </form>
                </>
              ) : (
                <div className="text-center py-6">
                  <motion.div
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold"
                  >
                    <CheckCircle2 className="h-8 w-8" />
                  </motion.div>
                  <h3 className="mt-6 font-display text-2xl font-black text-white uppercase tracking-wider">
                    Claim <span className="text-emerald-400">Sent!</span>
                  </h3>
                  <p className="mt-3 text-sm text-gray-300">
                    Congratulations! Your 3-Session VIP trial guest voucher has been secured in our guest log.
                  </p>
                  <div className="my-5 rounded-lg bg-luxury-gray/90 text-left p-4 border border-teal-500/10 font-mono text-xs text-gray-350">
                    <p className="text-brand-gold font-bold uppercase mb-1">PROMO VOUCHER SECURED:</p>
                    <p><span className="text-gray-500">Name:</span> {name}</p>
                    <p><span className="text-gray-500">Pass Code:</span> <span className="text-emerald-400">EXIT_PASS_X3</span></p>
                    <p><span className="text-gray-500">Voucher Value:</span> 3 Complimentary VIP Workouts</p>
                  </div>
                  <p className="text-[11px] text-gray-400">
                    We will SMS your verification barcode immediately. Show this code to the front lobby desk upon arrival. Enjoy your heavy lifting!
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-6 w-full rounded-xl border border-brand-gold/30 hover:bg-brand-gold/10 text-xs font-semibold tracking-wider text-brand-gold uppercase py-3 transition-colors duration-200 cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </div>
          </motion.div>
          
        </div>
      )}
    </AnimatePresence>
  );
}
