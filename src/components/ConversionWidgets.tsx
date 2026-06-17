import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Phone, Ticket, X, Calendar, Sparkles } from "lucide-react";

interface ConversionWidgetsProps {
  onOpenBooking: () => void;
}

export default function ConversionWidgets({ onOpenBooking }: ConversionWidgetsProps) {
  const [showScrollCTA, setShowScrollCTA] = useState(false);
  const [closedScrollCTA, setClosedScrollCTA] = useState(false);

  const phone = "+919820012345";
  const waLink = "https://wa.me/919820012345?text=Hi!%20I'm%20interested%20in%20Elite%20Gym's%20Free%20Trial%20Membership.";

  useEffect(() => {
    const handleScroll = () => {
      if (closedScrollCTA) return;

      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      if (docHeight > 0) {
        const scrollPct = (scrollTop / docHeight) * 100;
        // Check if user scrolled more than 60%
        if (scrollPct >= 60) {
          setShowScrollCTA(true);
        } else {
          // Keep active if it was already triggered, or hide if they scroll back up
          // Standard pattern: keep showing once triggered, or hide if scrolled back up. Let's keep showing once triggered!
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [closedScrollCTA]);

  return (
    <>
      {/* 1. Floating WhatsApp Button (Visible on all devices, bottom right-ish) */}
      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 flex flex-col items-end gap-2">
        {/* Pulsing attention badge */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="bg-black/95 text-emerald-400 text-[10px] font-mono font-bold tracking-widest uppercase py-1.5 px-3 border border-emerald-500/35 shadow-lg select-none flex items-center gap-1.5"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>WhatsApp Chat Online</span>
        </motion.div>

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg hover:scale-110 active:scale-95 transition-all shadow-[#25d366]/40 group cursor-pointer"
          title="WhatsApp Us"
          id="floating-whatsapp-btn"
        >
          {/* WhatsApp Icon wrapper in motion */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          >
            <MessageSquare className="h-6 w-6 stroke-[2.5px]" />
          </motion.div>
          
          {/* Hover helper text */}
          <span className="absolute right-16 bg-black/90 border border-gray-800 text-xs text-white font-mono uppercase tracking-wider py-1.5 px-3 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Launch WhatsApp Chat
          </span>
        </a>
      </div>

      {/* 2. Floating Call Button (Visible on Mobile only, bottom left-ish) */}
      <div className="fixed bottom-6 left-6 z-45 md:hidden">
        <a
          href={`tel:${phone}`}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-black shadow-lg hover:scale-108 active:scale-95 transition-all shadow-brand-gold/30 group cursor-pointer"
          title="Call Now"
          id="floating-call-btn"
        >
          <Phone className="h-6 w-6 fill-black stroke-black" />
        </a>
      </div>

      {/* 3. Sticky Mobile CTA (Bottom viewport lock, mobile only) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-black/90 border-t border-brand-gold/25 backdrop-blur-md p-3.5 sm:hidden flex items-center justify-between gap-3">
        <div className="text-left">
          <p className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">LIMITED TIME WEEKLY DEAL</p>
          <p className="text-xs font-display font-black text-white uppercase mt-0.5">3-DAY VIP GUEST PASS</p>
        </div>
        <button
          onClick={onOpenBooking}
          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-brand-gold-dark via-brand-gold to-brand-gold-light text-black text-xs font-bold uppercase tracking-wider font-display transition-all shadow-md shadow-brand-gold/20"
        >
          Book free trial
        </button>
      </div>

      {/* 4. Scroll Trigger CTA (Slide-in card once they scroll 60%, closeable) */}
      <AnimatePresence>
        {showScrollCTA && !closedScrollCTA && (
          <motion.div
            initial={{ opacity: 0, x: 100, y: 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-24 right-6 md:bottom-28 md:right-8 z-35 w-full max-w-sm overflow-hidden rounded-2xl border border-brand-gold/40 bg-luxury-black/95 p-5 gold-glow shadow-2xl hidden md:block"
          >
            {/* Close button inside scroll card */}
            <button
              onClick={() => {
                setClosedScrollCTA(true);
                setShowScrollCTA(false);
              }}
              className="absolute top-3.5 right-3.5 text-gray-400 hover:text-white"
              aria-label="Close offer notify"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {/* Banner logo */}
            <div className="flex items-center gap-2.5 mb-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-gold/10 text-brand-gold border border-brand-gold/20">
                <Ticket className="h-4 w-4" />
              </span>
              <p className="text-xs font-mono text-brand-gold font-bold uppercase tracking-wider">
                Special Discovery Deal
              </p>
            </div>

            {/* Body copy */}
            <h4 className="font-display font-extrabold text-white text-base uppercase leading-tight">
              Unlock Unlimited Gym <br />
              & <span className="text-brand-gold">Personal Training Access</span> Today
            </h4>
            
            <p className="text-xs font-light text-gray-400 mt-2 leading-relaxed">
              We noticed you are serious about fitness. Lock in your 3 complimentary VIP training passes before leaving our page.
            </p>

            {/* CTA inline */}
            <button
              onClick={() => {
                setClosedScrollCTA(true);
                onOpenBooking();
              }}
              className="mt-4 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-brand-gold-dark via-brand-gold to-brand-gold-light text-black text-xs font-bold uppercase tracking-wider font-display transition-all hover:brightness-108 active:scale-98 cursor-pointer"
            >
              Claim VIP guest pass
            </button>
            
            <p className="text-[9px] text-gray-550 text-center font-mono mt-2 uppercase">
              *Offer expires soon • No charge cards requested
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
