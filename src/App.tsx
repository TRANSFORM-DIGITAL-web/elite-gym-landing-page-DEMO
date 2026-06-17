import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import MembershipPlans from "./components/MembershipPlans";
import Trainers from "./components/Trainers";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import FreeTrialForm from "./components/FreeTrialForm";
import Location from "./components/Location";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import FormModal from "./components/FormModal";
import ExitPopup from "./components/ExitPopup";
import ConversionWidgets from "./components/ConversionWidgets";

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [initialGoal, setInitialGoal] = useState("");

  const handleOpenBooking = (goal = "") => {
    setInitialGoal(goal);
    setBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingOpen(false);
    setInitialGoal("");
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#eeeeee] flex flex-col justify-between selection:bg-brand-gold selection:text-black floating-widget-safe-padding">
      
      {/* Dynamic 24/7 Glow effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-brand-gold/[0.02] blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 h-[600px] w-[600px] rounded-full bg-brand-gold-dark/[0.02] blur-[150px]" />
      </div>

      {/* 1. Header/Navigation */}
      <Navbar onOpenBooking={() => handleOpenBooking("General Elite Trial")} />

      {/* Main layout container */}
      <main className="flex-grow z-10">
        
        {/* 2. Hero Section */}
        <Hero onOpenBooking={() => handleOpenBooking("Hero VIP pass")} />

        {/* 3. Why Choose Us Section */}
        <WhyChooseUs />

        {/* 4. Membership Plans Section */}
        <MembershipPlans onOpenBooking={handleOpenBooking} />

        {/* 5. Trainers Section */}
        <Trainers onOpenBooking={handleOpenBooking} />

        {/* 7. Testimonials Carousel Section */}
        <Testimonials />

        {/* 8. Gallery Grid Section */}
        <Gallery />

        {/* 10. Free Trial Section Form */}
        <FreeTrialForm />

        {/* 11. Location map & hours Section */}
        <Location />

        {/* 12. FAQ Section Accordions */}
        <FAQ />

        {/* 13. Final CTA conversion banner Section */}
        <FinalCTA onOpenBooking={() => handleOpenBooking("Final CTA bottom pass")} />

      </main>

      {/* 14. Footer with contact and Lead inspector database access */}
      <Footer />

      {/* OVERLAY CONVERSIONS & FLOATING UTILITIES */}
      
      {/* A. Reusable VIP Free Trial Modal */}
      <FormModal
        isOpen={bookingOpen}
        onClose={handleCloseBooking}
        initialGoal={initialGoal}
      />

      {/* B. Mouse Exit Intent Popup (Offers 3 free trial sessions) */}
      <ExitPopup />

      {/* C. Floating utilities: Floating WhatsApp, Mobile Floating call bubble, Mobile bottom sticky action bar, Scroll triggered invitation */}
      <ConversionWidgets onOpenBooking={() => handleOpenBooking("Conversion Widget Popup")} />

    </div>
  );
}
