import React, { useState, useEffect } from "react";
import { Dumbbell, Menu, X, ArrowRight } from "lucide-react";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Elite Philosophy", id: "why-choose-us" },
    { label: "Plans", id: "pricing" },
    { label: "Coaches", id: "trainers" },
    { label: "Location", id: "location" }
  ];

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-45 transition-all duration-300 ${
        scrolled
          ? "bg-black/90 border-b border-brand-gold/15 shadow-[0_4px_30px_rgba(0,0,0,0.8)] backdrop-blur-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group select-none">
            <div className="w-10 h-10 bg-brand-gold flex items-center justify-center font-black text-black text-2xl tracking-tighter italic">
              E
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase text-white font-display">
              ELITE GYM<span className="text-brand-gold">.</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link, i) => (
              <a
                key={i}
                href={`#${link.id}`}
                className="text-[11px] font-mono font-bold text-gray-300 hover:text-brand-gold uppercase tracking-widest transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action CTA */}
          <div className="hidden sm:block">
            <button
              onClick={onOpenBooking}
              className="group flex items-center justify-center gap-1.5 rounded-none bg-brand-gold py-3 px-6 text-xs font-black text-black uppercase tracking-widest font-display hover:bg-white transition-colors duration-200 cursor-pointer"
            >
              <span>Book Free Trial</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-1"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="fixed inset-x-0 top-[60px] bg-black/95 border-b border-brand-gold/15 p-6 space-y-4 lg:hidden backdrop-blur-md">
          <div className="flex flex-col gap-4">
            {links.map((link, i) => (
              <a
                key={i}
                href={`#${link.id}`}
                onClick={() => setIsOpen(false)}
                className="text-sm font-semibold text-gray-300 hover:text-brand-gold uppercase tracking-wide py-2 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-1.5 rounded-none bg-brand-gold py-3 px-4 text-xs font-black text-black uppercase tracking-widest font-display mt-2"
            >
              <span>Book Free Trial</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

    </nav>
  );
}
