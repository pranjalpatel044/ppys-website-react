import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { XMarkIcon } from "@heroicons/react/24/solid";
import QRimg from "../assets/phonepay1.png";

export default function DonatePopup({ show, onClose }) {
  if (!show) return null;

  const upiID = "6266038166@ybl";

  const copyUPI = () => {
    navigator.clipboard.writeText(upiID);
    toast.success("UPI ID Copied 😊");
    
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 backdrop-blur-sm">

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gray-900 border border-gray-700 shadow-xl w-[90%] md:w-[450px] p-6 rounded-lg relative"
      >
        <button onClick={onClose} className="absolute top-3 right-3 p-1 text-gray-400 hover:text-white">
          <XMarkIcon className="w-6" />
        </button>

        <h2 className="text-3xl font-semibold text-center text-orange-400">
          Support Our Mission
        </h2>

        <p className="text-gray-300 text-center mt-1 text-sm leading-5">
          आपका छोटा सहयोग भी बहुत मायने रखता है
        </p>

        <p className="text-gray-400 text-center mt-1">
          PhonePe / Google Pay / Paytm Accepted
        </p>

        <img
          src={QRimg}
          alt="qr"
          className="w-56 mx-auto mt-6 rounded-xl border border-gray-700 shadow-lg"
        />

        <div className="text-center mt-6">
          <p className="text-gray-300 font-medium">UPI ID</p>
          <p className="text-orange-500 font-bold mt-1">{upiID}</p>

          <button
            onClick={copyUPI}
            className="mt-3 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            Copy UPI
          </button>
        </div>
      </motion.div>

    </div>
  );
}
