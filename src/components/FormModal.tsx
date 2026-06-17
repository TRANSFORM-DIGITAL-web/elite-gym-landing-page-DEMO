import React, { useState } from "react";
import { X, Calendar, Dumbbell, Clock, Phone, User, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LeadSubmission } from "../types";

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialGoal?: string;
  onSuccess?: () => void;
}

export default function FormModal({ isOpen, onClose, initialGoal = "", onSuccess }: FormModalProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [fitnessGoal, setFitnessGoal] = useState(initialGoal || "Weight Loss");
  const [preferredTime, setPreferredTime] = useState("Morning (6 AM - 11 AM)");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) {
      alert("Please fill in all fields.");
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

    // Store in localStorage
    const existingLeads = JSON.parse(localStorage.getItem("elite_gym_leads") || "[]");
    localStorage.setItem("elite_gym_leads", JSON.stringify([newLead, ...existingLeads]));

    // Dispatch custom event to notify storage changes
    window.dispatchEvent(new Event("elite_leads_updated"));

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      if (onSuccess) onSuccess();
    }, 1200);
  };

  const handleReset = () => {
    setName("");
    setMobile("");
    setFitnessGoal("Weight Loss");
    setPreferredTime("Morning (6 AM - 11 AM)");
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-brand-gold/30 bg-luxury-black p-1 gold-glow"
          >
            {/* Top gold line */}
            <div className="h-1.5 w-full bg-gradient-to-r from-brand-gold-dark via-brand-gold to-brand-gold-light" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-brand-gold transition-colors duration-200"
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Modal Body */}
            <div className="p-6 md:p-8">
              {!submitted ? (
                <>
                  <div className="mb-6 text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/35 bg-brand-gold/10 px-3 py-1 text-xs font-mono tracking-wider text-brand-gold uppercase">
                      <Dumbbell className="h-3 w-3" /> VIP Guest Pass
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
                      Claim Your <span className="text-brand-gold">Free Trial</span>
                    </h3>
                    <p className="mt-2 text-sm text-gray-400">
                      Join Elite Gym today. Fill out your details below and a trainer will contact you shortly.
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
                          placeholder="John Doe"
                          className="w-full rounded-lg border border-gray-800 bg-luxury-gray py-2.5 pl-10 pr-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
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
                          placeholder="e.g. +1 (555) 0192"
                          className="w-full rounded-lg border border-gray-800 bg-luxury-gray py-2.5 pl-10 pr-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                        />
                      </div>
                    </div>

                    {/* Goal */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                        Your Main Fitness Goal
                      </label>
                      <select
                        value={fitnessGoal}
                        onChange={(e) => setFitnessGoal(e.target.value)}
                        className="w-full rounded-lg border border-gray-800 bg-luxury-gray py-2.5 px-3 text-sm text-white transition-colors focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                      >
                        <option value="Weight Loss">Weight Loss & Fat Burning</option>
                        <option value="Muscle Gain">Muscle Gain & Strength</option>
                        <option value="Personal Training">Elite Personal Training</option>
                        <option value="Group Classes">Group Fitness & HIIT</option>
                        <option value="Cardio Fitness">General Conditioning</option>
                      </select>
                    </div>

                    {/* Time */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                        Preferred Training Slot
                      </label>
                      <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <Clock className="h-4 w-4 text-brand-gold/60" />
                        </div>
                        <select
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          className="w-full rounded-lg border border-gray-800 bg-luxury-gray py-2.5 pl-10 pr-3 text-sm text-white transition-colors focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                        >
                          <option value="Morning (6 AM - 11 AM)">Morning (6 AM - 11 AM)</option>
                          <option value="Afternoon (11 AM - 4 PM)">Afternoon (11 AM - 4 PM)</option>
                          <option value="Evening (4 PM - 10 PM)">Evening (4 PM - 10 PM)</option>
                        </select>
                      </div>
                    </div>

                    {/* Disclaimer */}
                    <p className="text-[10px] text-gray-500 text-center mt-2 leading-relaxed">
                      By submitting, you agree to receive SMS or WhatsApp trial confirmation from Elite Gym support. No payment info required.
                    </p>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="group relative flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-brand-gold-dark via-brand-gold to-brand-gold-light py-3 px-4 text-sm font-bold text-black transition-all hover:brightness-110 active:scale-98 disabled:opacity-50 font-display uppercase tracking-wider cursor-pointer"
                    >
                      {loading ? (
                        <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent" />
                      ) : (
                        "Activate VIP Pass"
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-6">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-gold/10 border border-brand-gold text-brand-gold"
                  >
                    <CheckCircle className="h-10 w-10" />
                  </motion.div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white uppercase tracking-tight">
                    Booking <span className="text-brand-gold">Confirmed!</span>
                  </h3>
                  <p className="mt-3 text-sm text-gray-300">
                    Congratulations, <span className="text-brand-gold font-semibold">{name}</span>! Your VIP Guest Pass has been generated.
                  </p>
                  <div className="mt-6 rounded-xl border border-gray-800 bg-luxury-gray p-4 text-left">
                    <p className="text-xs text-gray-400 font-semibold mb-1 uppercase tracking-wider">Your Booking Details:</p>
                    <div className="space-y-1.5 text-xs text-gray-300 font-mono">
                      <p><span className="text-gray-500">Goal:</span> {fitnessGoal}</p>
                      <p><span className="text-gray-500">Slot:</span> {preferredTime}</p>
                      <p><span className="text-gray-500">Mobile:</span> {mobile}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-gray-400">
                    A certified Elite Gym personal trainer will call you within 1 hour to schedule your initial fitness screening and hand over your VIP RFID access band.
                  </p>
                  <button
                    onClick={handleReset}
                    className="mt-6 w-full rounded-lg border border-brand-gold/30 hover:bg-brand-gold/10 hover:border-brand-gold py-2.5 text-xs font-semibold tracking-wider text-brand-gold uppercase transition-all duration-200 cursor-pointer"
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
