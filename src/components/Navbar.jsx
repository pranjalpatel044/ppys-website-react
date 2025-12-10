import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import NavLogo from "../assets/logo1.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // auto close menu when screen becomes desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Our Work", to: "/our-work" },
    { label: "Volunteer", to: "/volunteer" },
    { label: "Contact", to: "/contact" }
  ];

  return (
    <nav className="fixed w-full z-50 backdrop-blur-lg bg-gray-900/70 border-b border-gray-800">

      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2 group">
          <img src={NavLogo} className="w-10 h-10" />
          <span className="text-xl font-bold text-orange-400 group-hover:text-orange-500 transition">
            PPYS
          </span>
        </Link>

        <ul className="hidden md:flex gap-8">
          {navLinks.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`relative text-gray-300 hover:text-orange-400 transition-all
                  ${location.pathname === item.to ? "text-orange-400 font-semibold" : ""}`}
              >
                {item.label}

                {location.pathname === item.to && (
                  <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-orange-400 rounded-full"></span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-orange-400"
        >
          {menuOpen ? <XMarkIcon className="w-7 h-7" /> : <Bars3Icon className="w-7 h-7" />}
        </button>

      </div>

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden bg-gray-900/95 backdrop-blur-lg px-6 py-6 space-y-4 transition-all duration-500
          ${menuOpen ? "opacity-100 translate-y-0" : "hidden"}
        `}
      >
        {navLinks.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => setMenuOpen(false)}
            className={`block text-lg ${
              location.pathname === item.to ? "text-orange-400 font-semibold" : "text-gray-300"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

    </nav>
  );
}
