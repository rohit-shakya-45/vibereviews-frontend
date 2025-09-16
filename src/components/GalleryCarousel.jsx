import React, { useRef, useEffect, useState } from "react";
import GalleryCard from "./GalleryCard";
import ReviewModal from "./ReviewModal";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function GalleryCarousel() {
  const scrollRef = useRef(null);
  const [reviews, setReviews] = useState([]);
  const [selectedReview, setSelectedReview] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/reviews")
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error("Error fetching reviews", err));
  }, []);

  const scroll = (direction) => {
    const scrollAmount = 270 * 4;
    scrollRef.current.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full flex justify-center px-4 md:px-10 py-8">
      <div className="w-full max-w-[900px] rounded-xl p-6 relative bg-white">

        {/* Left Arrow */}
        <button
          onClick={() => scroll(-1)}
          className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-10 w-14 h-14 bg-white shadow-lg rounded-full flex items-center justify-center"
        >
          <FiChevronLeft className="text-gray-500 text-3xl" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll(1)}
          className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-10 w-14 h-14 bg-white shadow-lg rounded-full flex items-center justify-center"
        >
          <FiChevronRight className="text-gray-500 text-3xl" />
        </button>

        {/* Carousel */}
        <div className="overflow-hidden">
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scroll-smooth no-scrollbar touch-pan-x cursor-grab active:cursor-grabbing"
            style={{
              WebkitOverflowScrolling: "touch",
            }}
          >
            {reviews.map((item, index) => (
              <div
                key={item._id || index}
                className="flex-shrink-0 w-[270px]"
                onClick={() => setSelectedReview(item)}
              >
                <GalleryCard item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-sm text-right text-gray-800 mt-4">
          Powered by <span className="font-bold">VibeReviews</span>
        </div>
      </div>

      {/* Modal */}
      {selectedReview && (
        <ReviewModal
          review={selectedReview}
          onClose={() => setSelectedReview(null)}
        />
      )}
    </div>
  );
}
