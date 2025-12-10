import { Link } from "react-router-dom";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";

// Sample gallery items
const galleryItems = [
  { type: "image", src: "/assets/gallery1.jpg", alt: "Gau Seva" },
  { type: "image", src: "/assets/gallery2.jpg", alt: "Food Donation" },
  { type: "video", src: "/assets/volunteer.mp4", alt: "Volunteer Activity" },
  { type: "image", src: "/assets/gallery3.jpg", alt: "Healthcare Support" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-14 pb-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-extrabold text-orange-500 tracking-wide">
            PPYS
          </h2>
          <p className="mt-4 leading-7 text-sm text-gray-400">
            Serving Gau Seva, Healthcare, Education, Food Donation & Community
            Welfare towards a better nation.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Our Work", "/our-work"],
              ["Volunteer", "/Volunteer"],
            ].map(([label, link]) => (
              <li key={label}>
                <Link
                  to={link}
                  className="hover:text-orange-400 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Contact</h3>
          <div className="space-y-3 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <PhoneIcon className="w-5 text-orange-400" />
              <p>+91-6266038166</p>
            </div>
            <div className="flex items-center gap-2">
              <EnvelopeIcon className="w-5 text-orange-400" />
              <p>info@ppys.org</p>
            </div>
            <div className="flex gap-2">
              <MapPinIcon className="w-5 text-orange-400" />
              <p>Madhya Pradesh, India</p>
            </div>
          </div>
        </div>
        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">
            Social Media
          </h3>

          <div className="flex items-center gap-5 text-2xl">
            <motion.a
              href="https://instagram.com/"
              target="_blank"
              whileHover={{ scale: 1.15 }}
              className="text-gray-400 hover:text-pink-500"
            >
              <FaInstagram />
            </motion.a>

            <motion.a
              href="https://facebook.com/"
              target="_blank"
              whileHover={{ scale: 1.15 }}
              className="text-gray-400 hover:text-blue-500"
            >
              <FaFacebook />
            </motion.a>

            <motion.a
              href="https://wa.me/916266038166"
              target="_blank"
              whileHover={{ scale: 1.15 }}
              className="text-gray-400 hover:text-green-500"
            >
              <FaWhatsapp />
            </motion.a>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-600 text-sm mt-12">
        © {new Date().getFullYear()} PPYS — All Rights Reserved.
      </p>
    </footer>
  );
}
