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

const Home = () => {
  return (
    <div className="shadow-2xl">
      <Hero />
      <Tracks />
      <ParentCorner />
      <Stories/>
      <Discover/>

      {/* <ScreenTime/> */}
      <Pricing/>
      <FAQ/>
   
    </div>
  );
};

export default Home;
