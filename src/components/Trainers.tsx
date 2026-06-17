import React from "react";
import { motion } from "motion/react";
import { Award, ShieldCheck, Dumbbell, Star, Calendar, MessageSquare } from "lucide-react";
import { Trainer } from "../types";

import trainerMarcus from "../assets/images/trainer_marcus_1781616703351.jpg";
import trainerSerena from "../assets/images/trainer_serena_1781616716794.jpg";
import trainerViktor from "../assets/images/trainer_viktor_1781616882140.jpg";

interface TrainersProps {
  onOpenBooking: (trainerName?: string) => void;
}

export default function Trainers({ onOpenBooking }: TrainersProps) {
  const trainers: Trainer[] = [
    {
      id: "marcus",
      name: "Vikram Malhotra",
      role: "Head Strength Coach",
      specialization: "Hypertrophy, Olympic Powerlifting & Physique transformations",
      experience: 12,
      image: trainerMarcus
    },
    {
      id: "serena",
      name: "Pooja Sharma",
      role: "Nutrition Specialist & HIIT Lead",
      specialization: "High Performance Conditioning, Fat Loss & Holistic Diets",
      experience: 8,
      image: trainerSerena
    },
    {
      id: "viktor",
      name: "Kabir Singh",
      role: "Elite Boxing & Combat Coach",
      specialization: "Pro Boxing Sparring, Agility Footwork & Speed Development",
      experience: 10,
      image: trainerViktor
    }
  ];

  return (
    <section id="trainers" className="relative py-24 bg-[#080808] overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-[20%] right-0 h-96 w-96 rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-0 h-96 w-96 rounded-full bg-brand-gold-dark/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold font-bold">
            Elite Leadership Team
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-none">
            Meet Your <br />
            <span className="text-outline-gold">Certified Coaches</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-brand-gold" />
          <p className="mt-4 text-base text-gray-400 font-light italic">
            Train with elite champions, physical scientists, and nutrition advisors dedicated to constructing your optimal fitness pathway.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-none border border-brand-gold/20 bg-[#0a0a0a] flex flex-col justify-between hover:border-brand-gold transition-all duration-300"
            >
              {/* Photo Area */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

                {/* Experience Badge */}
                <div className="absolute top-4 left-4 rounded-none bg-black border border-brand-gold/30 px-3 py-1.5 text-[9px] font-mono text-brand-gold uppercase tracking-widest backdrop-blur-xs flex items-center gap-1 font-bold">
                  <Star className="h-3 w-3 fill-brand-gold stroke-brand-gold animate-pulse" />
                  <span>{trainer.experience}Y EXP</span>
                </div>

                {/* Certification Badge */}
                <div className="absolute top-4 right-4 rounded-none bg-brand-gold px-2.5 py-1 text-[8px] font-black text-black uppercase tracking-widest shadow-md">
                  HEAD COACH
                </div>

                {/* Trainer Info (Floating on overlay bottom) */}
                <div className="absolute bottom-4 left-4 right-4 select-none">
                  <span className="font-mono text-[9px] text-brand-gold font-bold uppercase tracking-widest block">
                    {trainer.role}
                  </span>
                  <h3 className="font-display text-2xl font-black text-white mt-1 uppercase tracking-tight">
                    {trainer.name}
                  </h3>
                </div>
              </div>

              {/* Trainer Details & Core CTA */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1.5">Specialization</p>
                  <p className="text-xs text-gray-300 font-light leading-relaxed mb-6 italic">
                    {trainer.specialization}
                  </p>
                </div>

                {/* CTA Action button specifically targeting trainer */}
                <div className="pt-4 border-t border-brand-gold/10 flex gap-2">
                  <button
                    onClick={() => onOpenBooking(`Personal training with Coach ${trainer.name}`)}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-none bg-brand-gold/10 hover:bg-brand-gold text-brand-gold hover:text-black border border-brand-gold/30 py-3 text-[10px] font-black uppercase tracking-widest font-display transition-all cursor-pointer"
                  >
                    <Dumbbell className="h-3.5 w-3.5" />
                    <span>Train with {trainer.name.split(" ")[0]}</span>
                  </button>
                  
                  <a
                    href={`https://wa.me/919820012345?text=Hi!%20I'd%20love%20to%20book%20a%20personal%20fitness%20induction%20with%20Coach%20${encodeURIComponent(trainer.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-none border border-brand-gold/10 hover:bg-brand-gold/15 text-brand-gold hover:text-white transition-colors cursor-pointer"
                    title="Send WhatsApp Inquiry"
                  >
                    <MessageSquare className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
