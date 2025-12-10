import { useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import teamImg from "../assets/team.png"; // default image

// All members use the same default image
const teamMembers = [
  { name: "आशीष कुमार कोल", role: "अध्यक्ष", photo: teamImg },
  { name: "सचिन पटेल", role: "उपाध्यक्ष", photo: teamImg },
  { name: "निखिल सिंह पटेल", role: "प्रखंड मंत्री", photo: teamImg },
  { name: "प्रांजल पटेल", role: "तकनीकी प्रमुख", photo: teamImg },
  { name: "अभिषेक त्रिपाठी", role: "सचिव", photo: teamImg },
  { name: "सौरभ पटेल", role: "संगठन मंत्री", photo: teamImg },
  { name: "अश्विनी कोल", role: "सह संगठन मंत्री", photo: teamImg },
  { name: "आकलेश कोल", role: "जॉइंट सेक्रेटरी", photo: teamImg },
  { name: "विजय वर्मा", role: "इवेंट कोऑर्डिनेटर", photo: teamImg },
  { name: "शौर्य वर्मा", role: "इवेंट्स ऑफिसर", photo: teamImg },
  { name: "मनीष सिंह पटेल", role: "युवा प्रकोष्ठ अध्यक्ष", photo: teamImg },
];

export default function Team() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 240; // adjust width+gap
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-gray-900 text-gray-300 py-16 relative">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-extrabold text-orange-500 mb-8 text-center">
          Team Members
        </h2>

        <div className="relative">
          {/* Horizontal Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth py-2"
          >
            {teamMembers.concat(teamMembers).map((member, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="min-w-[200px] rounded-lg shadow-lg cursor-pointer overflow-hidden bg-gray-800 flex-shrink-0 text-center p-4"
              >
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-32 h-32 mx-auto rounded-full object-cover border-2 border-orange-500"
                />
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-400">{member.role}</p>
              </motion.div>
            ))}
          </div>

          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full shadow hover:bg-orange-500 z-10"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full shadow hover:bg-orange-500 z-10"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        </div>
      </div>
      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mt-20"
      >
        <Link
          to="/volunteer"
          className="px-10 py-4 bg-orange-500 hover:bg-orange-600 rounded-lg text-xl font-semibold transition"
        >
          Join as Volunteer
        </Link>
      </motion.div>
    </section>
  );
}
