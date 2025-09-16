// frontend/src/components/CardCarousel.jsx
import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { fetchCarouselReviews } from "../services/api";
import { FaCheckCircle } from "react-icons/fa";

function CardCarousel() {
  const [reviews, setReviews] = useState([]);
  const [config, setConfig] = useState(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const [selectedReview, setSelectedReview] = useState(null);

  // ✅ Config + Reviews load on mount
  useEffect(() => {
    loadConfig();
    loadCarouselReviews();
  }, []);

  // ✅ Load config from backend API
  const loadConfig = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/config");
      const data = await res.json();
      setConfig(data.cardsCarousel);
      setVisibleCount(data.cardsCarousel.reviewsOnDesktop);
    } catch (err) {
      console.error("❌ Failed to load config", err);
    }
  };

  // ✅ Load carousel reviews
  const loadCarouselReviews = async () => {
    try {
      const data = await fetchCarouselReviews();
      setReviews(data);
    } catch (err) {
      console.error("❌ Failed to load carousel reviews:", err);
    }
  };

  // ✅ Handle show more
  const handleShowMore = () => {
    setVisibleCount((prev) => prev + (config?.reviewsOnDesktop || 4));
  };

  // ✅ Image ratio helper
  const getAspectRatioStyle = (ratio) => {
    switch (ratio) {
      case "1:1":
        return { aspectRatio: "1 / 1" };
      case "3:4":
        return { aspectRatio: "3 / 4" };
      case "4:3":
        return { aspectRatio: "4 / 3" };
      case "16:9":
        return { aspectRatio: "16 / 9" };
      default:
        return { aspectRatio: "4 / 3" };
    }
  };

  // ✅ Loading state
  if (!config) return <p className="text-center">Loading...</p>;

  return (
    <div className="p-6" style={{ maxWidth: config.maximumWidth }}>
      <h2 className="text-2xl font-bold mb-6 text-center">Customer Reviews</h2>

      {reviews.length === 0 ? (
        <div className="text-center text-gray-500">No carousel reviews yet</div>
      ) : (
        <>
          {/* ✅ Grid Cards */}
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {reviews.slice(0, visibleCount).map((review) => (
              <div
                key={review._id}
                className="bg-white shadow-md flex flex-col overflow-hidden hover:shadow-lg transition rounded-xl"
                style={{
                  borderRadius: config.cornerRadius,
                  boxShadow: config.shadowAndBorder.dropShadowStyle,
                  border: config.shadowAndBorder.showBorder
                    ? "1px solid #ddd"
                    : "none",
                }}
                onClick={() => setSelectedReview(review)}
              >
                {/* ✅ Image on top */}
                {review.images && review.images.length > 0 && (
                  <div
                    className="w-full relative overflow-hidden bg-gray-100"
                    style={getAspectRatioStyle(config.imageRatio)}
                  >
                    <img
                      src={review.images[0]}
                      alt="review"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* ⭐ Stars */}
                <div className="flex justify-center mt-3">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <FaStar
                        key={i}
                        className="text-yellow-400 text-lg"
                      />
                    ))}
                </div>

                {/* ✅ User + Text */}
                <div
                  className="p-4 flex flex-col flex-grow text-center"
                  style={{
                    background: config.colors.textBackground,
                    color: config.colors.text,
                  }}
                >
                  <h3
                    className="text-lg font-semibold capitalize"
                    style={{ color: config.colors.reviewerName }}
                  >
                    {review.user}
                    {review.verified && (
                  <FaCheckCircle className="text-black text-sm ml-1" />

                    )}
                  </h3>
                  <p className="text-sm mt-2">
                    {review.text.length > config.maxCharacters
                      ? review.text.slice(0, config.maxCharacters) + "..."
                      : review.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* ✅ Show More Button */}
          {visibleCount < reviews.length && (
            <div className="flex justify-center mt-6">
              <button
                onClick={handleShowMore}
                className="px-6 py-2 border rounded-lg transition"
                style={{
                  borderColor: config.colors.arrow,
                  color: config.colors.arrow,
                  background: config.colors.arrowBackground,
                }}
              >
                Show More
              </button>
            </div>
          )}
        </>
      )}

      {/* ✅ Review Popup Modal */}
      {selectedReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md md:max-w-3xl flex flex-col md:flex-row relative overflow-hidden">
            {/* ✅ Close Button */}
            <button
              onClick={() => setSelectedReview(null)}
              className="absolute top-3 right-3 rounded-full w-8 h-8 flex items-center justify-center"
              style={{ background: "#eee", color: "#000" }}
            >
              ✕
            </button>

            {/* ✅ Left Section with Image */}
            <div
              className="w-full md:w-1/2 relative flex items-center justify-center bg-black"
              style={getAspectRatioStyle(config.imageRatio)}
            >
              {selectedReview.images && selectedReview.images.length > 0 ? (
                <img
                  src={selectedReview.images[0]}
                  alt="review"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              ) : (
                <div className="text-gray-400">No image</div>
              )}
            </div>

            {/* ✅ Right Content */}
            <div
              className="w-full md:w-1/2 p-6 flex flex-col"
              style={{
                height: config.cardHeight.desktop,
                background: config.colors.textBackground,
                color: config.colors.text,
              }}
            >
              <h3
                className="text-lg font-semibold"
                style={{ color: config.colors.reviewerName }}
              >
                {selectedReview.user}
              </h3>
              <div className="flex items-center my-2">
                {Array(selectedReview.rating)
                  .fill(0)
                  .map((_, i) => (
                    <FaStar key={i} style={{ color: config.colors.stars }} />
                  ))}
              </div>
              <p className="mb-4">{selectedReview.text}</p>

              {/* ✅ Product Info */}
              {selectedReview.product && (
                <div className="mt-auto border-t pt-4 flex items-center gap-3">
                  <img
                    src={selectedReview.images?.[0]}
                    alt="product"
                    className="w-12 h-12 rounded object-cover"
                  />
                  <div>
                    <p className="font-semibold">{selectedReview.product}</p>
                    <button className="mt-1 px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200">
                      View Product
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CardCarousel;
