import React from "react";
import Hero from "../components/Hero";
// import LatestCollectioon from "../components/LatestCollectioon";
// import BestSealer from "../components/BestSealer";
// import Ourpolicy from "../components/Ourpolicy";
import { Link, NavLink } from "react-router-dom";
// import ScreenTime from "../components/ScreenTime";
import Tracks from "../components/Tracks";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";
import ParentCorner from "../components/Parentcorner";
import Stories from "../components/Stories";
import Discover from "../components/Discover";
import TeachingSystem from "../components/TeachingSystem";
import JourneySection from "../components/JourneySection";
import WhyUs from "../components/WhyUs";
import Testimonials from "../components/Testimonials";

const Home = () => {
  return (
    <div className="shadow-2xl">
      <Hero />
      <TeachingSystem />
        <JourneySection />
      <Tracks />
      {/* <ParentCorner /> */}
      <WhyUs/>
      <Testimonials/>
    
      {/* <Stories/> */}
      {/* <Discover/> */}

      {/* <ScreenTime/> */}
      {/* <Pricing/> */}
      <FAQ/>
   
    </div>
  );
};

export default Home;
