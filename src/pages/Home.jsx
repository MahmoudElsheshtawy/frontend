// import React from "react";
// import Hero from "../components/Hero";

// import Tracks from "../components/Tracks";
// import FAQ from "../components/FAQ";

// import TeachingSystem from "../components/TeachingSystem";
// import JourneySection from "../components/JourneySection";
// import WhyUs from "../components/WhyUs";
// import Testimonials from "../components/Testimonials";
// import FloatingWhatsApp from "../components/FloatingWhatsApp";

// const Home = () => {
//   return (
//     <div className="shadow-2xl">
//       <Hero />
//       <TeachingSystem />
//       <JourneySection />
//       <Tracks />
//       <WhyUs />
//       <Testimonials />

//       <FAQ />

//       <FloatingWhatsApp />
//     </div>
//   );
// };

// export default Home;
import React, { lazy, Suspense } from "react";
import Hero from "../components/Hero";

const TeachingSystem = lazy(() => import("../components/TeachingSystem"));
const JourneySection = lazy(() => import("../components/JourneySection"));
const Tracks = lazy(() => import("../components/Tracks"));
const WhyUs = lazy(() => import("../components/WhyUs"));
const Testimonials = lazy(() => import("../components/Testimonials"));
const FAQ = lazy(() => import("../components/FAQ"));
const FloatingWhatsApp = lazy(() => import("../components/FloatingWhatsApp"));

const Home = () => {
  return (
    <div className="shadow-2xl">
      <Hero />

      <Suspense fallback={<div className="min-h-[100vh]" />}>
        <TeachingSystem />
        <JourneySection />
        <Tracks />
        <WhyUs />
        <Testimonials />
        <FAQ />
        <FloatingWhatsApp />
      </Suspense>
    </div>
  );
};

export default Home;