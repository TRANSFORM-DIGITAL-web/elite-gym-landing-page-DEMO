import React from "react";
import { motion } from "motion/react";
import { Check, Flame, Trophy, Award, Sparkles, CheckCircle } from "lucide-react";
import { Plan } from "../types";

interface MembershipPlansProps {
  onOpenBooking: (goal?: string) => void;
}

export default function MembershipPlans({ onOpenBooking }: MembershipPlansProps) {
  const plans: Plan[] = [
    {
      id: "monthly",
      name: "Monthly",
      price: "₹1,000",
      period: "/ month",
      features: [
        "24/7 gym access",
        "Fitness screening",
        "Locker & sauna access",
        "Wi-Fi & charging",
        "2 Group classes per month"
      ],
      recommended: false
    },
    {
      id: "quarterly",
      name: "Quarterly",
      price: "₹2,700",
      period: "/ 3 months",
      badge: "MOST POPULAR",
      features: [
        "Everything in Monthly Plan",
        "1 Training session",
        "Diet guidance",
        "Unlimited group classes",
        "Juice bar discount",
        "1 Guest pass per month"
      ],
      recommended: true
    },
    {
      id: "annual",
      name: "Annual",
      price: "₹9,000",
      period: "/ year",
      badge: "BEST VALUE",
      features: [
        "24/7 gym access",
        "6 Training sessions",
        "Monthly fitness check",
        "Unlimited group classes",
        "Free juice bar access",
        "Gym kit",
        "Guest passes"
      ],
      recommended: false
    }
  ];

  return (
    <section id="pricing" className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Background Gold Ambient lighting */}
      <div className="absolute top-[50%] left-1/2 -translate-x-1/10 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-brand-gold/5 blur-[150px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold font-bold">
            Membership Plans
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-none">
            Choose Your <br />
            <span className="text-outline-gold">Plan</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-brand-gold" />
          <p className="mt-4 text-base text-gray-400 font-light italic">
            Simple pricing. No hidden fees. Cancel anytime.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-6">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative flex flex-col justify-between rounded-none p-8 backdrop-blur-sm transition-all duration-300 ${
                plan.recommended
                  ? "border-2 border-brand-gold bg-brand-gold text-black shadow-[0_0_30px_rgba(212,175,55,0.30)] scale-102 lg:-translate-y-4"
                  : "border border-brand-gold/20 bg-[#0a0a0a] hover:border-brand-gold/60"
              }`}
            >
              {/* Recommended Badge */}
              {plan.badge && (
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 uppercase tracking-widest font-mono text-2xs font-black px-4 py-1.5 rounded-none shadow-md flex items-center gap-1 ${
                  plan.recommended ? "bg-black text-brand-gold" : "bg-brand-gold text-black"
                }`}>
                  <Flame className="h-3 w-3 animate-pulse" />
                  <span>{plan.badge}</span>
                </div>
              )}

              {/* Plan Header */}
              <div>
                <span className={`text-2xs font-mono tracking-widest uppercase font-black ${plan.recommended ? "text-black/80" : "text-brand-gold"}`}>
                  {plan.name}
                </span>

                <div className="mt-4 flex items-baseline">
                  <span className={`font-display text-5xl font-black tracking-tighter uppercase ${plan.recommended ? "text-black" : "text-white"}`}>
                    {plan.price}
                  </span>
                  <span className={`ml-1 text-xs font-mono font-bold uppercase ${plan.recommended ? "text-black/70" : "text-gray-400"}`}>
                    {plan.period}
                  </span>
                </div>

                {/* Subtext info */}
                <p className={`mt-2 text-2xs font-mono uppercase tracking-widest font-bold ${plan.recommended ? "text-black/60" : "text-gray-500"}`}>
                  {plan.id === "monthly" && "Try us out"}
                  {plan.id === "quarterly" && "Most popular"}
                  {plan.id === "annual" && "Best value"}
                </p>

                {/* Divider */}
                <div className={`mt-6 h-px w-full ${plan.recommended ? "bg-black/10" : "bg-brand-gold/15"}`} />

                {/* Features List */}
                <ul className="mt-6 space-y-4">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <div className={`mt-0.5 p-0.5 ${plan.recommended ? "text-black" : "text-brand-gold"}`}>
                        <CheckCircle className="h-4 w-4 stroke-[3px]" />
                      </div>
                      <span className={`text-[11px] font-mono font-bold uppercase tracking-wide leading-snug ${plan.recommended ? "text-black" : "text-gray-300"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Action */}
              <div className="mt-8 pt-4">
                <button
                  onClick={() => onOpenBooking(plan.name)}
                  className={`w-full py-4 px-6 rounded-none font-black uppercase font-display tracking-widest text-xs transition-all duration-200 active:scale-98 cursor-pointer border ${
                    plan.recommended
                      ? "bg-black text-brand-gold hover:bg-neutral-900 border-black"
                      : "bg-[#111111] text-brand-gold border-brand-gold/40 hover:bg-brand-gold hover:text-black hover:border-brand-gold"
                  }`}
                >
                  Select Plan
                </button>
                <p className={`text-[9px] uppercase tracking-wider font-bold text-center mt-3 font-mono ${plan.recommended ? "text-black/60" : "text-gray-500"}`}>
                  No registration fees. Cancel anytime.
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Brand promise banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-none border border-brand-gold/20 bg-[#0a0a0a] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-none bg-brand-gold/10 text-brand-gold border border-brand-gold/20">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-base font-display font-black text-white uppercase tracking-wider">Our Guarantee</h4>
              <p className="text-xs text-gray-400 font-light leading-relaxed max-w-xl italic mt-1">
                Not satisfied with your membership? We'll work with you to make it right. Cancel anytime, no questions asked.
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenBooking("Elite Induction")}
            className="rounded-none border-2 border-white hover:border-brand-gold hover:text-brand-gold bg-transparent text-2xs font-black uppercase tracking-widest text-white py-4.5 px-8 cursor-pointer transition-all duration-200"
          >
            Ask Questions
          </button>
        </motion.div>

      </div>
    </section>
  );
}
