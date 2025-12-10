// src/Pages/Volunteer.jsx
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useState } from "react";

export default function Volunteer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // basic client-side validation 
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill name, email and message.");
      return;
    }

    setIsLoading(true);
    const loadingToastId = toast.loading("Sending...");

    try {
      // build FormData for Web3Forms
      const fd = new FormData();
      fd.append("access_key", "dcc544d1-acfa-4159-b0c8-95906aecb0de");
      fd.append("subject", "Volunteer Application - PPYS");
      fd.append("name", formData.name);
      fd.append("email", formData.email);
      fd.append("phone", formData.phone);
      fd.append("message", formData.message);
      // optional: add redirect or subject
      // fd.append("redirect", "https://yourdomain.com/thank-you");

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      toast.dismiss(loadingToastId);

      if (data.success) {
        toast.success("Volunteer request sent! 🙌");
        setShowPopup(true);
        // reset form state
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        // web3forms returns errors in data.error or data.message
        const errMsg =
          (data && data.message) ||
          (data && data.error) ||
          "Failed to send, try again.";
        toast.error(errMsg);
      }
    } catch (err) {
      toast.dismiss();
      toast.error("Network error. Please try again.");
      console.error("Volunteer submit error:", err);
    } finally {
      setIsLoading(false);
      // auto close popup after 3.5s 
      if (showPopup) {
        setTimeout(() => setShowPopup(false), 3500);
      }
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100 px-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center max-w-3xl mx-auto"
      >
        <h1 className="text-5xl font-bold text-orange-400">Become a Volunteer</h1>
        <p className="mt-4 text-gray-300 text-lg">
          आइए बदलाव का हिस्सा बनें और समाज सुधार में योगदान दें।
        </p>
      </motion.div>

      
      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto mt-16 backdrop-blur-xl bg-gray-800/40 border border-gray-700/40 p-10 rounded-2xl shadow-xl"
      >
        {/* Why Volunteer */}
        <h2 className="text-3xl font-semibold text-orange-300">Why Volunteer?</h2>
        <ul className="mt-4 space-y-2 text-gray-300 list-disc list-inside">
          <li>समाज सेवा और राष्ट्र निर्माण में योगदान</li>
          <li>लीडरशिप और कम्युनिकेशन स्किल्स में सुधार</li>
          <li>समाज के युवाओं के साथ नेटवर्क बढ़ाना</li>
          <li>सोशल, शिक्षा और स्वास्थ्य कार्यक्रमों में भागीदारी</li>
        </ul>

        {/* Divider */}
        <div className="my-8 h-px bg-gray-700"></div>

        {/* Form */}
        <h3 className="text-2xl font-semibold text-orange-300 mb-4">
          Volunteer Application
        </h3>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="flex flex-col md:flex-row gap-4">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              type="text"
              placeholder="Full Name"
              required
              className="bg-gray-900/50 border border-gray-700 px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-400 w-full"
            />

            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              placeholder="Email Address"
              required
              className="bg-gray-900/50 border border-gray-700 px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-400 w-full"
            />
          </div>

          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            type="text"
            placeholder="Phone Number"
            className="bg-gray-900/50 border border-gray-700 px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-400 w-full"
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Why do you want to volunteer?"
            required
            className="h-32 bg-gray-900/50 border border-gray-700 px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-400 w-full"
          ></textarea>

          <motion.button
            whileHover={{ scale: 1.03 }}
            type="submit"
            disabled={isLoading}
            className={`px-10 py-3 rounded-lg font-semibold shadow-lg text-white ${
              isLoading ? "bg-orange-400/70 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600"
            }`}
            aria-busy={isLoading}
          >
            {isLoading ? "Sending..." : "Submit"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
