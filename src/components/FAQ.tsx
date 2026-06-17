import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from "lucide-react";

export default function FAQ() {
  // Designated 5 specific questions
  const faqs = [
    {
      question: "Do you offer free trials?",
      answer: "Yes, absolutely! We provide a comprehensive 3-Day VIP Guest Pass, allowing you unlimited complete access to our cardio suites, weight rooms, lockers, and spa saunas. You can trigger yours instantly by keying in your phone number in any 'Book Free Trial' modal form on this website. No payment detail coordinates are required!"
    },
    {
      question: "Are personal trainers available?",
      answer: "Yes. Every Elite Gym coach is certified and holds professional training degrees with over 5+ years of verified clinical and competition bodybuilding training experience. We provide tailored 1:1 sessions, customized biomechanics body inspections, and progressive strength blueprints. All VIP Guest activations include a complimentary personal training orientation call!"
    },
    {
      question: "What are membership fees?",
      answer: "Our basic Elite Monthly program starts at $99/mo, giving you complete unlimited access to the gym premises 24/7. Our popular Elite Pro Quarterly program is priced at $249, which includes a personal training consultation and meal plans. For maximum lifetime values, the VIP Elite Annual program is priced at $799, giving you personal training vouchers, juice bar beverages, and hoodie swag."
    },
    {
      question: "Is nutrition guidance included?",
      answer: "Individually customized macro caloric guidelines and nutritional advisory plans are fully included in our Quarterly Pro and VIP Annual enrollment programs. For Monthly subscribers, we hold regular free nutritional group workshops and provide premium meal replacement smoothies at our on-site juice bar."
    },
    {
      question: "What are gym timings?",
      answer: "We are open 24 Hours a day, 7 Days a week for all active enrolled members utilizing our RFID entry bands. Front desk advisory staff, guest orientation reps, and personal training coaches are physically present in the lobby from 06:00 AM to 10:00 PM daily to coordinate trials and welcome walk-ins."
    }
  ];

  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Background glow shadow */}
      <div className="absolute top-[40%] right-0 h-80 w-80 rounded-full bg-brand-gold/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold font-bold">
            Frequently Asked Queries
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-none">
            Have Any <br />
            <span className="text-outline-gold">Questions?</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-brand-gold" />
          <p className="mt-4 text-sm text-gray-400 font-light italic">
            Review detailed operational details about Elite Gym. If your question is not listed below, please call or WhatsApp our support line!
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isExpanded = expandedIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-none border border-brand-gold/15 bg-[#0a0a0a] overflow-hidden transition-all duration-300 hover:border-brand-gold/50"
              >
                <button
                  onClick={() => toggleExpand(idx)}
                  className="w-full flex items-center justify-between text-left p-5 md:p-6 cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <HelpCircle className={`h-5 w-5 shrink-0 transition-colors duration-250 ${isExpanded ? "text-brand-gold" : "text-gray-500"}`} />
                    <span className="font-display font-black text-white text-base md:text-lg tracking-tight uppercase">
                      {faq.question}
                    </span>
                  </div>
                  
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5 text-brand-gold shrink-0 transition-transform duration-200" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500 shrink-0 transition-transform duration-200" />
                  )}
                </button>

                {/* Answer area with animations */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 md:pb-8 text-xs md:text-sm text-gray-300 font-light leading-relaxed border-t border-brand-gold/10 pt-4 italic">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
