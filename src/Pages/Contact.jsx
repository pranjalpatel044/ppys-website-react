import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function Contact() {

  const onSubmit = async (event) => {
    event.preventDefault();

    toast.loading("Sending...");

    const formData = new FormData(event.target);
    formData.append("subject", "Contact Application - PPYS");
    formData.append("access_key", "dcc544d1-acfa-4159-b0c8-95906aecb0de");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    toast.dismiss();
    const data = await response.json();

    if (data.success) {
      toast.success("Message Sent Successfully 🙌");
      event.target.reset();
    } else {
      toast.error("Failed! Try Again 😢");
    }
  };

  return (
    <>

      <div id="contact" className="pt-24 min-h-screen bg-gray-900 text-white">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center px-6"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-orange-400">
            Contact Us
          </h1>
          <p className="mt-4 text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            Have questions or want to join our mission? Send us a message!
          </p>
        </motion.div>

        {/* Form + Info */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 py-16">
          {/* Form */}
          <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold text-orange-400 mb-6">
              Send a Message
            </h2>

            <form onSubmit={onSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <textarea
                name="message"
                placeholder="Your Message..."
                required
                className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 h-32 focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <button className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-semibold transition">
                Send Message
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="bg-gray-800 border border-gray-700 p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold text-orange-400 mb-6">
              Contact Details
            </h2>

            <p className="text-gray-300 mb-3">
              <b>Phone:</b> +91-9876543210
            </p>
            <p className="text-gray-300 mb-3">
              <b>Email:</b> info@ppys.org
            </p>
            <p className="text-gray-300">
              <b>Address:</b> Madhya Pradesh
            </p>
          </div>
        </div>

        {/* Map */}
        <div className="max-w-6xl mx-auto px-6 pb-16">
          <h2 className="text-2xl font-semibold text-orange-400 mb-6 text-center">
            Our Location
          </h2>
          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-800 h-[350px]">
            <iframe
              src="https://www.google.com/maps/embed?...yourmap"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
}
