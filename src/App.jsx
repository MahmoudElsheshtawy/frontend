// import React from "react";
// import { Route, Routes } from "react-router-dom";

// import Home from "./pages/Home";


// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// // import ParentCorner from "./components/Parentcorner";

// const App = () => {
//   return (
//     <div className="w-full min-h-screen">
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         {/* <Route path="/parents" element={<ParentCorner />} /> */}
//       </Routes>

//       <Footer />
//     </div>
//   );
// };

// export default App;
import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen w-full">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;