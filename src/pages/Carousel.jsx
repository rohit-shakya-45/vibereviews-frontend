import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import ReviewModal from "../components/ReviewModal"; // ✅ modal import

function CarouselSkeleton() {
  const [reviews, setReviews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [openModal, setOpenModal] = useState(false); // ✅ modal state

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("http://localhost:5000/api/carousel");
        const data = await res.json();
        setReviews(data);
      } catch (err) {
        console.error("❌ Failed to fetch reviews:", err);
      }
    })();
  }, []);

  if (reviews.length === 0) {
    return <div className="text-center p-8">Loading reviews...</div>;
  }

  const currentReview = reviews[currentIndex];

  // ✅ Collect images
  let collectedImages = [];
  if (currentReview.images && currentReview.images.length > 0) {
    collectedImages.push(...currentReview.images);
  }

  let idx = (currentIndex + 1) % reviews.length;
  while (collectedImages.length < 3 && idx !== currentIndex) {
    const nextReview = reviews[idx];
    if (nextReview.images && nextReview.images.length > 0) {
      collectedImages.push(...nextReview.images);
    }
    idx = (idx + 1) % reviews.length;
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
    setActiveImageIndex(0);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    setActiveImageIndex(0);
  };

  const handleImageClick = (i) => {
    setActiveImageIndex(i);
    setOpenModal(true); // ✅ open modal on image click
  };

  return (
    <div className="p-8 relative max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">CUSTOMER REVIEWS</h2>

      <div className="relative flex items-center gap-6">
        {/* Left Button */}
        <button
          onClick={handlePrev}
          className="absolute left-0 z-10 bg-white shadow rounded-full w-10 h-10 flex items-center justify-center"
        >
          <FaChevronLeft />
        </button>

        {/* Review Text */}
        <div className="h-[360px] w-[400px] rounded-2xl shadow flex flex-col justify-between bg-[#faf4f0] p-6">
          <div>
            <div className="text-5xl text-brown-700 mb-2">“</div>
            <div className="flex text-orange-500 mb-3 text-lg">
              {Array(currentReview.rating)
                .fill(0)
                .map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
            </div>
            <p className="text-gray-800 mb-4 text-lg leading-relaxed line-clamp-5">
              {currentReview.text}
            </p>
          </div>
          <p className="font-semibold flex items-center gap-2">
            {currentReview.user}
            {currentReview.verified && (
              <span className="text-green-600 text-sm">✔ Verified purchase</span>
            )}
          </p>
        </div>

        {/* Images Section */}
        <div className="flex gap-4 w-full">
          {collectedImages.slice(0, 3).map((img, i) => (
            <div
              key={i}
              onClick={() => handleImageClick(i)}
              className={`cursor-pointer rounded-2xl shadow overflow-hidden transition-all duration-300 ${
                i === activeImageIndex
                  ? "w-[300px] h-[360px]"
                  : "w-[150px] h-[360px]"
              }`}
            >
              <img
                src={img}
                alt={`review-img-${i}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Right Button */}
        <button
          onClick={handleNext}
          className="absolute right-0 z-10 bg-white shadow rounded-full w-10 h-10 flex items-center justify-center"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* ✅ Modal open karega */}
      {openModal && (
        <ReviewModal
          review={currentReview}
          activeImageIndex={activeImageIndex}
          onClose={() => setOpenModal(false)}
        />
      )}
    </div>
  );
}

export default CarouselSkeleton;
