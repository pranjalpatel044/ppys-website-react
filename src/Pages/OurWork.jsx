import { useState } from "react";
import { motion } from "framer-motion";
import DonatePopup from "../components/DonatePopup";
import { useNavigate } from "react-router-dom";

// images
import Project1 from "../assets/project1.png";
import Project2 from "../assets/project2.png";
import Project3 from "../assets/project3.png";

const allProjects = [
  {
    title: "Gau Seva",
    category: "Gau Seva",
    desc: "गोसेवा, गौ रक्षा एवं पशु सेवा के लिए संगठन लगातार कार्यरत रहता है।",
    image: Project1,
  },
  {
    title: "Food Donation",
    category: "Food",
    desc: "ज़रूरतमंद परिवारों को भोजन वितरण एवं राशन सहायता उपलब्ध कराना।",
    image: Project2,
  },
  {
    title: "Education & Health",
    category: "Education/Healthcare",
    desc: "ग्रामीण क्षेत्रों में शिक्षा, स्वास्थ्य शिविर एवं जन-जागरूकता का अभियान।",
    image: Project3,
  },
];

const categories = ["All", "Gau Seva", "Food", "Education/Healthcare"];

export default function OurWork() {
  const [category, setCategory] = useState("All");
  const [openDonate, setOpenDonate] = useState(false);
  const navigate = useNavigate();

  const filtered =
    category === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === category);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 pt-28 pb-20 text-gray-100">
      <DonatePopup show={openDonate} onClose={() => setOpenDonate(false)} />

      {/* heading */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center px-6 max-w-4xl mx-auto"
      >
        <h1 className="text-5xl font-bold text-orange-400">हमारे कार्य</h1>
        <p className="mt-4 text-lg text-gray-300">
          गौ सेवा, शिक्षा, भोजन वितरण और ग्रामीण विकास जैसे क्षेत्रों में संगठन
          सक्रिय रूप से कार्य करता है।
        </p>
      </motion.div>

      {/* tabs */}
      <div className="flex justify-center gap-4 mt-12 flex-wrap">
        {categories.map((c) => (
          <motion.button
            key={c}
            whileTap={{ scale: 0.9 }}
            onClick={() => setCategory(c)}
            className={`px-5 py-2 rounded-full font-semibold transition-all ${
              category === c
                ? "bg-orange-500 text-white"
                : "bg-gray-700 hover:bg-orange-400 hover:text-white"
            }`}
          >
            {c}
          </motion.button>
        ))}
      </div>

      {/* cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 px-6 mt-16">
        {filtered.map((p, index) => (
          <motion.div
            key={p.title}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="backdrop-blur-xl bg-gray-800/40 border border-gray-700/30 rounded-xl overflow-hidden shadow-xl hover:shadow-orange-400/20"
          >
            <img
              className="w-full h-48 object-cover"
              src={p.image}
              alt={p.title}
            />

            <div className="p-6">
              <h3 className="text-2xl font-semibold text-orange-300">
                {p.title}
              </h3>

              <p className="mt-2 text-gray-300">{p.desc}</p>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => setOpenDonate(true)}
                  className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600"
                >
                  Donate
                </button>

                <button
                  onClick={() => navigate("/volunteer")}
                  className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600"
                >
                  Volunteer
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
