import React from "react";
import { motion } from "motion/react";
import { Phone, MessageSquare, ArrowRight, Activity, Dumbbell } from "lucide-react";

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export default function FinalCTA({ onOpenBooking }: FinalCTAProps) {
  const phone = "+919820012345";
  const waLink = "https://wa.me/919820012345?text=Hi!%20I'm%20ready%20to%20become%20my%20best%20version%20at%20Elite%20Gym.";

  return (
    <section className="relative py-28 bg-black overflow-hidden border-t border-brand-gold/15">
      {/* Dynamic Background gold highlights */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#050505] to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[80%] left-[50%] -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-brand-gold/5 blur-[150px] pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Animated Dumbbell badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex h-14 w-14 items-center justify-center rounded-none bg-brand-gold/5 border border-brand-gold/30 text-brand-gold mb-6 animate-pulse"
        >
          <Dumbbell className="h-6 w-6" />
        </motion.div>

        {/* Big Conversion Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-white uppercase leading-[0.9]"
        >
          Ready To Become <br />
          <span className="text-outline-gold block mt-2">Your Best Version?</span>
        </motion.h2>

        {/* Subcopy */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto text-sm sm:text-base text-gray-400 font-light leading-relaxed mt-6 italic"
        >
          No more postponing. No more excuses. Work alongside state-certified coaches, utilize elite-tier machinery list, and claim your complimentary VIP pass today.
        </motion.p>

        {/* CTA Button Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 max-w-2xl mx-auto"
        >
          {/* 1. Book Free Trial Button */}
          <button
            onClick={onOpenBooking}
            className="group w-full sm:w-auto flex items-center justify-center gap-2 rounded-none bg-brand-gold py-4.5 px-8 text-xs font-black text-black uppercase tracking-widest font-display transition-all hover:bg-white duration-300 cursor-pointer"
          >
            <span>Book Free Trial</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* 2. Call Now Button */}
          <a
            href={`tel:${phone}`}
            className="group w-full sm:w-auto flex items-center justify-center gap-2 rounded-none border border-brand-gold/20 hover:border-brand-gold bg-black py-4.5 px-8 text-xs font-black text-brand-gold tracking-widest uppercase font-display transition-all duration-300 cursor-pointer"
          >
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>

          {/* 3. WhatsApp Us Button */}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto flex items-center justify-center gap-2 rounded-none border border-emerald-500/20 hover:border-emerald-500 bg-black py-4.5 px-8 text-xs font-black text-emerald-400 tracking-widest uppercase font-display transition-all duration-300 cursor-pointer"
          >
            <MessageSquare className="h-4 w-4 text-[#25d366]" />
            <span>WhatsApp Us</span>
          </a>
        </motion.div>

        {/* Quick Trust statement labels */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-[10px] font-bold font-mono text-gray-500 uppercase tracking-widest border-t border-brand-gold/10 pt-8">
          <p>✓ 100% Free Activation</p>
          <p>✓ Instant Enrolment</p>
          <p>✓ Cancel Anytime</p>
        </div>

      </div>
    </section>
  );
}
