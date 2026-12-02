import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contect from "./pages/Contect";
import Login from "./pages/Login";
import LearningJourney from "./pages/LearningJourney";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ParentCorner from "./components/Parentcorner";

const App = () => {
  return (
    <div className="w-full min-h-screen">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/parents" element={<ParentCorner />} />
        <Route path="/LearningJourney" element={<LearningJourney />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;