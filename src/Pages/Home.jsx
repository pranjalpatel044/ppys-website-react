import { useState } from "react";
import DonatePopup from "../components/DonatePopup"; // <-- add this
import { motion } from "framer-motion";
import HeroBackground from "../assets/hero.png"
import About from "./About";
import Team from "../components/Team";
import Gallery from "../components/Gallery";

export default function Home() {

  const [openDonate, setOpenDonate] = useState(false);

  return (
    <>
      {/* Full Hero Section */}
      <div id="home" className="w-full h-screen relative overflow-hidden">

        <div className="absolute inset-0">
          <img src={HeroBackground} alt="hero" className="w-full h-full object-cover" />
        </div>

        <div className="absolute inset-0 bg-black/60"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-orange-400">
            प्रगति पथ युवा संगठन
          </h1>

          <p className="text-lg md:text-2xl text-gray-200 mt-4">
            युवाओं के सहयोग, सेवा और समर्पण से राष्ट्र निर्माण
          </p>

          <button
            onClick={() => setOpenDonate(true)}
            className="mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg text-lg"
          >
            Support our Mission
          </button>
        </motion.div>
      </div>

      <DonatePopup show={openDonate} onClose={() => setOpenDonate(false)} />

        <Team />
    </>
  );
}
