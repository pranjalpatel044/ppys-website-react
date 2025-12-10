import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

// Sample gallery items
const galleryItems = [
  { type: "image", src: "/assets/gallery1.jpg", alt: "Gau Seva" },
  { type: "image", src: "/assets/gallery2.jpg", alt: "Food Donation" },
  { type: "video", src: "/assets/volunteer.mp4", alt: "Volunteer Activity" },
  { type: "image", src: "/assets/gallery3.jpg", alt: "Healthcare Support" },
  { type: "image", src: "/assets/gallery4.jpg", alt: "Education Support" },
];

export default function Gallery() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 240; // width + gap
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className=" bg-gray-900 text-gray-300 max-w-7xl mx-auto px-6 relative">
      <h3 className= "text-3xl font-extrabold text-orange-500 mb-6 text-center">
        Our Work Gallery
      </h3>

      <div className="relative">
        {/* Horizontal Scroll Container */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth py-2"
        >
          {galleryItems.concat(galleryItems).map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="min-w-[200px] rounded-lg shadow-lg cursor-pointer overflow-hidden flex-shrink-0"
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-40 object-cover"
                />
              ) : (
                <video
                  src={item.src}
                  controls
                  className="w-full h-40 object-cover"
                />
              )}
              <p className="p-2 text-center text-sm text-gray-400">{item.alt}</p>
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
  );
}
