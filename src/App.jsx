import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import OurWork from "./Pages/OurWork";
import Contact from "./Pages/Contact";
import Volunteer from "./Pages/Volunteer";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  return (
    <Router>
      <>
        <ScrollToTop />
        <Navbar />
        <Toaster position="top-center" />

        {/* Router Pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-work" element={<OurWork />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer */}
        <Footer />
      </>
    </Router>
  );
};

export default App;
