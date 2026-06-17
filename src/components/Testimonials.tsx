import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquare } from "lucide-react";
import { Testimonial } from "../types";

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: "test_1",
      name: "Devendra K.",
      rating: 5,
      plan: "VIP Elite Annual Member",
      review: "Absolutely top-tier. The equipment is pristine, the staff treat you by name, and the locker rooms are cleaner than five-star high-end hotels. Training here has completely reprogrammed my athletic limits."
    },
    {
      id: "test_2",
      name: "Rupa M.",
      rating: 5,
      plan: "Elite Pro Quarterly Member",
      review: "The group fitness training exercises here are insane. Coach Pooja's energy pushes you to your absolute maximum while correcting posture instantly. I registered on a guest pass and upgraded after 1 hour."
    },
    {
      id: "test_3",
      name: "Balaji S.",
      rating: 5,
      plan: "Elite Monthly Member",
      review: "Hands down the gold standard of training. The personalized bodybuilding guidance and automated nutrition trackers eliminated all the stressful guesswork. Best gym investment of my entire career."
    },
    {
      id: "test_4",
      name: "Sandhya L.",
      rating: 5,
      plan: "VIP Elite Annual Member",
      review: "I've tried five different local crossfit facilities, and none match the coaching pedigree here. The premium steam saunas, organic juice bar, and continuous biomechanics screening are phenomenal."
    }
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-play timer
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="relative py-24 bg-[#080808] overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[40%] left-10 h-72 w-72 rounded-full bg-brand-gold/5 blur-[80px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold font-bold">
            Member Endorsements
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-none">
            What Our <br />
            <span className="text-outline-gold">Members Say</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-brand-gold" />
        </div>

        {/* Testimonial Box */}
        <div className="relative bg-[#0a0a0a] border border-brand-gold/15 rounded-none p-8 md:p-12 backdrop-blur-sm">
          <Quote className="absolute top-6 left-6 h-12 w-12 text-brand-gold/10 fill-brand-gold/10" />

          {/* Slider Content */}
          <div className="min-h-[160px] flex flex-col justify-center items-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonials[activeIdx].id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Five gold stars */}
                <div className="flex justify-center gap-1">
                  {[...Array(testimonials[activeIdx].rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand-gold stroke-brand-gold" />
                  ))}
                </div>

                {/* Narrative text */}
                <p className="text-base md:text-lg text-gray-200 leading-relaxed max-w-3xl font-light italic">
                  "{testimonials[activeIdx].review}"
                </p>

                {/* Reviewer Meta */}
                <div className="pt-4 border-t border-brand-gold/10 inline-block">
                  <p className="font-display font-black text-white text-base tracking-tight uppercase">
                    {testimonials[activeIdx].name}
                  </p>
                  <p className="font-mono text-[9px] text-brand-gold uppercase tracking-widest mt-1 font-bold">
                    {testimonials[activeIdx].plan}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="absolute inset-y-0 -left-4 md:-left-6 flex items-center">
            <button
              onClick={handlePrev}
              className="flex h-10 md:h-12 w-10 md:w-12 items-center justify-center rounded-none border border-brand-gold/15 bg-black text-gray-400 hover:text-brand-gold hover:border-brand-gold transition-all duration-200 shadow-md cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
            </button>
          </div>

          <div className="absolute inset-y-0 -right-4 md:-right-6 flex items-center">
            <button
              onClick={handleNext}
              className="flex h-10 md:h-12 w-10 md:w-12 items-center justify-center rounded-none border border-brand-gold/15 bg-black text-gray-400 hover:text-brand-gold hover:border-brand-gold transition-all duration-200 shadow-md cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
            </button>
          </div>
        </div>

        {/* Indicator hashes */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`h-1 cursor-pointer transition-all duration-200 ${
                activeIdx === idx ? "w-8 bg-brand-gold" : "w-3 bg-gray-800"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
