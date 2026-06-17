import React from "react";
import { motion } from "motion/react";
import { MapPin, Phone, MessageSquare, Mail, Clock, CalendarDays, ExternalLink } from "lucide-react";

export default function Location() {
  // Beautiful luxury coordinates address
  const phone = "+91 98200 12345";
  const email = "membership@elitegym.in";
  const address = "Skyline Corporate Park, Ground Floor, Off Bandra-Kurla Complex (BKC), Mumbai, MH 400051";

  // Styled Dark Theme Map Embed (pointing to BKC Mumbai)
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.793796541604!2d72.86178347582236!3d19.072836282131922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8e2bd0612bb%3A0xe53be0d0840dc803!2sBandra%20Kurla%20Complex%2C%20Bandra%20East%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1718520000000!5m2!1sen!2sin";

  const businessHours = [
    { days: "Monday - Friday", hours: "05:00 AM - 11:00 PM" },
    { days: "Saturday", hours: "06:00 AM - 09:00 PM" },
    { days: "Sunday", hours: "07:00 AM - 07:00 PM" },
    { days: "Card Members VIP Access", hours: "24 Hours (7 Days a week)" }
  ];

  return (
    <section id="location" className="relative py-24 bg-[#080808] overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold font-bold">
            Club Location & Timings
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-none">
            Find Our <br />
            <span className="text-outline-gold">Premium Center</span>
          </h2>
          <div className="mt-4 mx-auto h-1 w-20 bg-brand-gold" />
          <p className="mt-4 text-base text-gray-400 font-light italic">
            Located in the luxury dining and premium commercial heart of Bandra-Kurla Complex (BKC). Easily accessible with complimentary on-site private valet service.
          </p>
        </div>

        {/* main details grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column Left: Details & Working hours (5-cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Contact details Card */}
            <div className="bg-[#0a0a0a] border border-brand-gold/15 p-6 md:p-8 rounded-none flex flex-col space-y-5">
              <h3 className="font-display font-black text-lg text-white uppercase tracking-widest border-b border-brand-gold/10 pb-3">
                Elite Lounge & Desk
              </h3>

              {/* Address detail */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-brand-gold/5 border border-brand-gold/25 text-brand-gold">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">Club Address</p>
                  <p className="text-xs font-light text-gray-300 mt-1 leading-relaxed">
                    {address}
                  </p>
                </div>
              </div>

              {/* Phone detail */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-brand-gold/5 border border-brand-gold/25 text-brand-gold">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">Join Hotline Call</p>
                  <a href={`tel:${phone}`} className="text-base font-black text-white mt-1 hover:text-brand-gold transition-colors block">
                    {phone}
                  </a>
                </div>
              </div>

              {/* Email detail */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-brand-gold/5 border border-brand-gold/25 text-brand-gold">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-450 uppercase tracking-widest font-bold">Digital Desk Mail</p>
                  <a href={`mailto:${email}`} className="text-xs text-gray-300 mt-1 hover:text-brand-gold transition-colors block font-mono font-bold">
                    {email}
                  </a>
                </div>
              </div>
            </div>

            {/* Timings Card */}
            <div className="bg-[#0a0a0a] border border-brand-gold/15 p-6 md:p-8 rounded-none flex flex-col space-y-4">
              <h3 className="font-display font-black text-lg text-white uppercase tracking-widest border-b border-brand-gold/10 pb-3 flex items-center gap-2">
                <Clock className="h-5 w-5 text-brand-gold" />
                <span>Operating Hours</span>
              </h3>

              <div className="space-y-3">
                {businessHours.map((bh, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs py-1 border-b border-brand-gold/10 last:border-0 last:pb-0">
                    <span className="text-gray-400 font-bold uppercase tracking-wider text-[10px]">{bh.days}</span>
                    <span className={`font-mono text-xs font-black ${bh.days.includes("24") ? "text-brand-gold" : "text-white"}`}>{bh.hours}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Column Right: Responsive Google Map (7-cols) */}
          <div className="lg:col-span-7 rounded-none overflow-hidden border border-brand-gold/20 shadow-xl min-h-[350px] relative">
            {/* Embedded maps iframe */}
            <iframe
              src={mapEmbedUrl}
              className="absolute inset-0 w-full h-full border-0 brightness-85 contrast-95 invert-[0.9] hue-rotate-[180deg]"
              allowFullScreen={false}
              loading="lazy"
              tabIndex={0}
              title="Google Map location of Elite Gym"
            />
            {/* Highlighted Badge coordinates overlay */}
            <div className="absolute bottom-4 left-4 bg-[#0a0a0a] rounded-none p-3.5 border border-brand-gold/30 backdrop-blur-xs flex items-center gap-2.5 max-w-xs sm:max-w-md">
              <MapPin className="h-5 w-5 text-brand-gold shrink-0" />
              <div>
                <p className="text-xs font-black text-white uppercase tracking-widest">VIP Private Valet Gate</p>
                <p className="text-[10px] text-gray-500 font-medium">Complimentary parking credentials included on active guest activations.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
