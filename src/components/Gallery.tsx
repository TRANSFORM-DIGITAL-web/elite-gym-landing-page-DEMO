import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, Image as ImageIcon, Grid, Plus, X } from "lucide-react";
import { GalleryItem } from "../types";

export default function Gallery() {
  const categories = [
    { value: "all", label: "Show All" },
    { value: "equipment", label: "Equipment" },
    { value: "workout", label: "Workout Areas" },
    { value: "groups", label: "Group Classes" },
    { value: "training", label: "Personal Training" }
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: "gal_1",
      title: "Gold Weight Racks",
      category: "equipment",
      image: "https://images.unsplash.com/photo-1637666062717-1c6bcfa4a4df?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal_2",
      title: "Deadlift Power Platform",
      category: "workout",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal_3",
      title: "HIIT Performance Group",
      category: "groups",
      image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal_4",
      title: "Stretching Cardio Deck",
      category: "workout",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal_5",
      title: "Luxury Boxing Assembly",
      category: "groups",
      image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "gal_6",
      title: "1:1 Calisthenics Routine",
      category: "training",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop"
    }
  ];

  const [activeCat, setActiveCat] = useState("all");
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => activeCat === "all" || item.category === activeCat
  );

  return (
    <section id="gallery" className="relative py-24 bg-[#050505] overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold font-bold">
            Club Environment
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-none">
            Luxury Gym <br />
            <span className="text-outline-gold">Gallery</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-brand-gold" />
          <p className="mt-4 text-base text-gray-400 font-light italic">
            Take an immersive virtual tour through our premium strength chambers, cardio zones, and boutique wellness lounge.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
               key={cat.value}
               onClick={() => setActiveCat(cat.value)}
               className={`px-4 py-3 text-xs font-black uppercase tracking-widest font-display rounded-none transition-all duration-200 cursor-pointer ${
                activeCat === cat.value
                  ? "bg-brand-gold text-black"
                  : "border border-brand-gold/15 hover:border-brand-gold/65 bg-black text-gray-400 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Image Grid with Animations */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group relative h-72 rounded-none overflow-hidden border border-brand-gold/15 bg-black cursor-pointer shadow-md shadow-black/40"
                onClick={() => setSelectedImg(item.image)}
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-50"
                  referrerPolicy="no-referrer"
                />

                {/* Overlapped details on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">
                        {item.category}
                      </span>
                      <h4 className="font-display font-black text-white text-base mt-2 uppercase tracking-wide">
                        {item.title}
                      </h4>
                    </div>
                    
                    {/* Expand icon container */}
                    <div className="flex h-10 w-10 items-center justify-center rounded-none bg-brand-gold text-black shadow-lg">
                      <Plus className="h-5 w-5 stroke-[3px]" />
                    </div>
                  </div>
                </div>

                {/* Subtle static border hint */}
                <div className="absolute inset-0 rounded-none border-2 border-brand-gold/0 group-hover:border-brand-gold/30 transition-all" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Pop-up Modal */}
        <AnimatePresence>
          {selectedImg && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedImg(null)}
                className="absolute inset-0 bg-black/95 backdrop-blur-xs"
              />
              
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-none border border-brand-gold/25 p-1 bg-black z-10"
              >
                {/* Close Button overlay */}
                <button
                  onClick={() => setSelectedImg(null)}
                  className="absolute top-4 right-4 z-20 rounded-none bg-black/60 p-2 text-white hover:text-brand-gold hover:bg-black/80 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                <img
                  src={selectedImg}
                  alt="Expanded gallery view"
                  className="max-w-full max-h-[80vh] object-contain rounded-none"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
