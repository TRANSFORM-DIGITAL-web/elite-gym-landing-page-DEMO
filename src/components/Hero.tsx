import React from "react";
import { motion } from "motion/react";
import { Dumbbell, Users, Award, ShieldCheck, ArrowRight, MessageSquare } from "lucide-react";
import heroBg from "../assets/images/gym_hero_bg_1781616686694.jpg";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  // WhatsApp Link
  const waLink = "https://wa.me/919820012345?text=Hi!%20I'm%20interested%20in%20Elite%20Gym's%20Free%20Trial%20Membership.";

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* Background Image with elegant luxury dark gradient overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Premium Gym Interior"
          className="h-full w-full object-cover object-center opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#050505] to-transparent" />
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-brand-gold/5 via-transparent to-transparent hidden md:block" />
      </div>

      {/* Decorative Gold Elements */}
      <div className="absolute top-[20%] left-[10%] h-72 w-72 rounded-full bg-brand-gold/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[5%] h-96 w-96 rounded-full bg-brand-gold-dark/10 blur-[100px] pointer-events-none" />

      {/* Grid Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-8 flex flex-col space-y-8 text-left">
            
            {/* Logo and Premium Tagline */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 max-w-fit"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gold-dark to-brand-gold p-0.5 shadow-md">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-black">
                  <Dumbbell className="h-5 w-5 text-brand-gold" />
                </div>
              </div>
              <span className="font-display font-bold text-lg text-white uppercase tracking-[0.25em]">
                ELITE<span className="text-brand-gold">GYM</span>
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-ping" />
              <span className="text-xs font-mono uppercase tracking-wider text-brand-gold font-semibold ml-1">
                Luxury Fitness Club
              </span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.85] font-black uppercase tracking-tighter text-white"
              >
                Transform<br />
                <span className="text-outline-gold">Your Body.</span><br />
                <span className="text-white block mt-2">Transform Life.</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="max-w-2xl text-lg text-gray-400 md:text-xl font-light leading-relaxed italic"
              >
                Professional state-certified trainers, modern equipment, and proven high-performance fitness programs designed for elite results.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-5 pt-3"
            >
              {/* Primary: Trial */}
              <button
                onClick={onOpenBooking}
                className="group relative flex items-center justify-center gap-2 rounded-none bg-brand-gold text-black border-2 border-brand-gold py-4 px-9 text-xs md:text-sm font-black transition-all hover:bg-white hover:border-white duration-300 font-display uppercase tracking-widest cursor-pointer shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] transform hover:-translate-y-0.5"
              >
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black text-[8px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 border border-brand-gold/20 whitespace-nowrap animate-bounce">
                  ⚡ 3-DAY FREE ACCESS
                </span>
                <span>Claim Free Pass</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              {/* Secondary: WhatsApp */}
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 rounded-none border-2 border-emerald-500 bg-emerald-500/5 py-4 px-9 text-xs md:text-sm font-black text-emerald-400 transition-all hover:bg-emerald-500 hover:text-black hover:border-emerald-500 duration-300 cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.15)] hover:shadow-[0_0_35px_rgba(16,185,129,0.4)] transform hover:-translate-y-0.5"
              >
                <div className="relative flex h-3 w-3 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </div>
                <span className="font-display tracking-widest uppercase">Instant WhatsApp Chat</span>
              </a>
            </motion.div>

            {/* Trust Indicators Section */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-12 border-t border-brand-gold/20 pt-8 mt-4 max-w-2xl"
            >
              {/* 500+ Members */}
              <div>
                <span className="font-display text-4xl font-black text-brand-gold block">
                  500+
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 block mt-1 font-mono font-bold">Active Members</span>
              </div>
              
              {/* 12 Elite Trainers */}
              <div>
                <span className="font-display text-4xl font-black text-brand-gold block">
                  12
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 block mt-1 font-mono font-bold">Elite Trainers</span>
              </div>

              {/* 24/7 Club Access */}
              <div>
                <span className="font-display text-4xl font-black text-brand-gold block">
                  24/7
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 block mt-1 font-mono font-bold">Club Access</span>
              </div>
            </motion.div>

          </div>

          {/* Hero Decorative Right (Floating luxury accent badge or abstract) */}
          <div className="lg:col-span-4 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative p-6 rounded-none border border-brand-gold/20 bg-[#0a0a0a]/90 backdrop-blur-md max-w-sm ml-auto"
            >
              <div className="absolute -top-3 right-3 px-3 py-1 bg-brand-gold text-black text-[9px] font-black uppercase tracking-widest z-10 shadow-lg">
                NEW OFFER
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-none bg-brand-gold/10 border border-brand-gold/30 text-brand-gold">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">Elite Guarantee</p>
                  <p className="text-lg font-display font-black uppercase tracking-tight text-white leading-none mt-1">Gym Assessment</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Join today to gain unlimited access to our gold-tier training facilities, state-of-the-art diagnostic screening, and specialized coach feedback.
                </p>

                <div className="border-t border-brand-gold/10 pt-4 space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-mono tracking-wider uppercase">
                    <span className="text-gray-500">Premium Addon:</span>
                    <span className="font-bold text-white">Valet & Spa Included</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono tracking-wider uppercase">
                    <span className="text-gray-500">Trial Period:</span>
                    <span className="font-bold text-brand-gold">3 Days Free Pass</span>
                  </div>
                </div>

                <button
                  onClick={onOpenBooking}
                  className="w-full flex items-center justify-center gap-2 rounded-none border border-brand-gold hover:bg-brand-gold hover:text-black text-brand-gold py-3 text-xs font-black uppercase tracking-widest transition-all duration-300 cursor-pointer"
                >
                  <span>Claim Guest Pass</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
