import { motion } from "framer-motion";
import AboutImage from "../assets/about.png";
import Team1 from "../assets/team1.jpg";
import Team2 from "../assets/team2.png";
import Team3 from "../assets/team3.jpg";

export default function About() {
  const team = [
    { name: "श्री आशीष कुमार कोल", role: "अध्यक्ष", img: Team1 },
    { name: "श्री निखिल सिंह पटेल", role: "प्रखंड मंत्री", img: Team3 },
    { name: "श्री प्रांजल पटेल", role: "तकनीकी प्रमुख", img: Team2 },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-200">
      {/* Header */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center px-6">
        <h1 className="text-5xl font-bold text-orange-400 drop-shadow-lg">
          हमारे बारे में
        </h1>
        <p className="mt-5 text-lg max-w-3xl mx-auto text-gray-300">
          प्रगति पथ युवा संगठन युवाओं की ताकत को सामाजिक विकास और राष्ट्र निर्माण में जोड़ने के लिए कार्यरत है।
        </p>
      </motion.div>

      {/* Mission section */}
      <div className="max-w-6xl mx-auto mt-20 flex flex-col md:flex-row items-center gap-12 px-6">
        {/* text */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="space-y-8 md:w-1/2"
        >
          <h2 className="text-3xl font-semibold text-orange-300">हमारा लक्ष्य</h2>
          <p className="leading-relaxed text-gray-300">
            युवाओं में जागरूकता, शिक्षा, सहायता और समाज सेवा को बढ़ावा देना और मानवता की सेवा के पथ पर आगे बढ़ाना।
          </p>

          <h2 className="text-3xl font-semibold text-orange-300">हमारा उद्देश्य</h2>
          <p className="leading-relaxed text-gray-300">
            समाज में सकारात्मक बदलाव लाना, ज़रूरतमंदों की सहायता करना और युवाओं को सामाजिक कार्यों से जोड़ना।
          </p>

          <h2 className="text-3xl font-semibold text-orange-300">हमारी प्राथमिकताएँ</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>मानवता की सेवा</li>
            <li>शिक्षा एवं जागरूकता</li>
            <li>स्वास्थ्य और पर्यावरण</li>
            <li>युवा सशक्तिकरण</li>
            <li>समुदाय विकास</li>
          </ul>
        </motion.div>

        {/* image */}
        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          src={AboutImage}
          className="rounded-xl shadow-2xl w-full md:w-[480px]"
        />
      </div>

      {/* Team */}
      <h2 className="text-4xl font-bold text-center text-orange-400 mt-28">Our Leaders</h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 mt-12 px-6">
        {team.map((m, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.06 }}
            className="backdrop-blur-md bg-gray-800/40 border border-gray-700/40 rounded-xl p-6 text-center shadow-xl"
          >
            <img className="w-32 h-32 mx-auto rounded-full object-cover shadow-lg" src={m.img} />

            <h3 className="text-xl mt-5 font-semibold text-orange-300">{m.name}</h3>
            <p className="text-gray-300">{m.role}</p>
          </motion.div>
        ))}
      </div>

      
    </div>
  );
}
