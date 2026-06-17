import React from "react";
import { motion } from "motion/react";
import {
  Dumbbell,
  ShieldAlert,
  Sparkles,
  Clock,
  Apple,
  Users,
  CheckCircle2,
  Cpu
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: Cpu,
      title: "Modern Equipment",
      description: "State-of-the-art gym with cutting-edge heavy weight plates, professional cardio equipment, and automated biological posture trackers."
    },
    {
      icon: Sparkles,
      title: "Certified Trainers",
      description: "Each of our coaches is state-certified and has over 5+ years of training athletes, bodybuilders, and fitness beginners."
    },
    {
      icon: CheckCircle2,
      title: "Personal Guidance",
      description: "Get bespoke customized fitness trackers, customized weekly regimes, and dedicated personal assistance tailored to your anatomy."
    },
    {
      icon: Clock,
      title: "Flexible Timings",
      description: "We are open 24/7 all seasons (except major holidays). Work out when inspiration or drive hits you, day or night."
    },
    {
      icon: Apple,
      title: "Nutrition Support",
      description: "Access customized daily caloric meal plans, continuous macromolecule tracking guidance, and a premium health juice bar on-site."
    },
    {
      icon: Users,
      title: "Group Classes",
      description: "Access premium motivating group fitness formats like HIIT, Heavy CrossFit, Power Yoga, and Boxing circuits led by experts."
    }
  ];

  return (
    <section id="why-choose-us" className="relative py-24 bg-[#080808] overflow-hidden">
      {/* Decorative Glowing Accent */}
      <div className="absolute top-[30%] -right-32 h-96 w-96 rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] -left-32 h-96 w-96 rounded-full bg-brand-gold-dark/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Text */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold font-bold">
            The Elite Distinction
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-none">
            Why Stand Out <br />
            <span className="text-outline-gold">With Our Club</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-brand-gold" />
          <p className="mt-4 text-base text-gray-400 font-light italic">
            We provide a world-class luxury gym environment configured with premium services and elite experts dedicated to enabling your wellness physical transformation.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const numberStr = String(idx + 1).padStart(2, "0");
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, borderColor: "#d4af37" }}
                className="group relative flex flex-col justify-between rounded-none border border-brand-gold/15 bg-[#0a0a0a] p-6 md:p-8 backdrop-blur-sm transition-all duration-300"
              >
                {/* Background gradient hint */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/0 via-brand-gold/0 to-brand-gold/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Custom Elegant Number Accent */}
                <div className="absolute top-4 right-4 text-2xl font-black italic text-brand-gold/20 group-hover:text-brand-gold/50 transition-colors duration-300 font-display">
                  {numberStr}
                </div>

                <div className="relative z-10">
                  {/* Icon Square */}
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-none bg-brand-gold/5 border border-brand-gold/20 text-brand-gold transition-colors duration-300 group-hover:bg-brand-gold group-hover:text-black">
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-black text-white uppercase tracking-wider mb-3 transition-colors duration-200 group-hover:text-brand-gold">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Accent border hint */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-brand-gold transition-all duration-300 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
