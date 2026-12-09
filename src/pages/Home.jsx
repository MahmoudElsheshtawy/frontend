import React from "react";
import Hero from "../components/Hero";

import Tracks from "../components/Tracks";
import FAQ from "../components/FAQ";

import TeachingSystem from "../components/TeachingSystem";
import JourneySection from "../components/JourneySection";
import WhyUs from "../components/WhyUs";
import Testimonials from "../components/Testimonials";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const Home = () => {
  return (
    <div className="shadow-2xl">
      <Hero />
      <TeachingSystem />
      <JourneySection />
      <Tracks />
      <WhyUs />
      <Testimonials />

      <FAQ />

      <FloatingWhatsApp />
    </div>
  );
};

export default Home;