import React, { useEffect, useMemo, useState } from "react";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { fetchCarouselReviews } from "../services/api";

function ReviewsCarousel() {
  const [reviews, setReviews] = useState([]);
  const [config, setConfig] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedReview, setSelectedReview] = useState(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    loadConfig();
    loadCarouselReviews();
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const loadConfig = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/config");
      const data = await res.json();
      setConfig(data.cardsCarousel);
    } catch (err) {
      console.error("\u274C Failed to load config", err);
    }
  };

  const loadCarouselReviews = async () => {
    try {
      const data = await fetchCarouselReviews();
      setReviews(data);
    } catch (err) {
      console.error("\u274C Failed to load carousel reviews:", err);
    }
  };

  const perView = useMemo(() => {
    if (!config) return 3;
    return isMobile ? (config.reviewsOnMobile || 1) : (config.reviewsOnDesktop || 3);
  }, [config, isMobile]);

  const cardWidthPct = 100 / (perView || 1);

  const handleNext = () => {
    const maxIndex = Math.max(0, reviews.length - perView);
    if (currentIndex < maxIndex) setCurrentIndex(i => i + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(i => i - 1);
  };

  const getAspectRatioStyle = (ratio) => {
    switch (ratio) {
      case "1:1": return { aspectRatio: "1 / 1" };
      case "3:4": return { aspectRatio: "3 / 4" };
      case "4:3": return { aspectRatio: "4 / 3" };
      case "16:9": return { aspectRatio: "16 / 9" };
      default: return { aspectRatio: "4 / 3" };
    }
  };

  const clamp3 = {
    display: "-webkit-box",
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  };

  if (!config) return <p className="text-center">Loading...</p>;

  return (
    <div
      className="p-6 relative mx-auto pb-32 overflow-x-hidden"
      style={{ maxWidth: config.maximumWidth }}
    >
      {reviews.length === 0 ? (
        <div className="text-center text-gray-500">No carousel reviews yet</div>
      ) : (
        <div className="relative max-w-6xl mx-auto overflow-x-hidden">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / (perView || 1))}%)`,
              }}
            >
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="px-3 flex-shrink-0 box-border min-w-0"
                  style={{ flex: `0 0 ${cardWidthPct}%`, maxWidth: `${cardWidthPct}%` }}
                  onClick={() => setSelectedReview(review)}
                >
                  <div
                    className="bg-white flex flex-col hover:shadow-lg transition rounded-2xl mb-8"
                    style={{
                      boxShadow: config.shadowAndBorder.dropShadowStyle,
                      border: config.shadowAndBorder.showBorder ? "1px solid #e5e7eb" : "none",
                      minHeight: "380px",
                    }}
                  >
                    {/* IMAGE */}
                    {review.images?.length > 0 && (
                      <div
                        className="w-full relative overflow-hidden bg-gray-100 rounded-t-2xl"
                        style={getAspectRatioStyle(config.imageRatio)}
                      >
                        <img
                          src={review.images[0]}
                          alt="review"
                          className="absolute inset-0 w-full h-full object-cover"
                          loading="lazy"
                        />

                        {/* ⭐ RATING PILL */}
                     <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 z-10">
  <div
    className="bg-white px-3 py-2 shadow-md flex items-center justify-center"
    style={{
      borderRadius: "8px",
      boxShadow: "0 2px 7px rgba(0,0,0,0.06), 0 4px 20px rgba(0,0,0,0.08)",
    }}
    onClick={(e) => e.stopPropagation()}
  >
    {Array.from({ length: Math.max(1, Math.round(review.rating || 5)) }).map((_, i) => (
      <FaStar
        key={i}
        style={{
          color: config.colors.stars || "#FFD700",
          fontSize: "25px",
        }}
      />
    ))}
  </div>
</div>

                      </div>
                    )}

                    {/* TEXT */}
                    <div
                      className="pt-4 pb-3 px-4 flex flex-col flex-grow text-center"
                      style={{
                        background: config.colors.textBackground || "#FFFFFF",
                        color: config.colors.text || "#000000",
                      }}
                    >
                      <div className="flex items-center justify-center gap-1">
                        <h3
                          className="text-lg font-semibold capitalize"
                          style={{ color: config.colors.reviewerName || "#000000" }}
                        >
                          {review.user}
                        </h3>
                        {review.verified && (
                          <MdVerified size={18} style={{ color: "#000000" }} />
                        )}
                      </div>
                      <p className="text-sm mt-2 leading-relaxed" style={clamp3}>
                        {review.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ARROWS */}
          {currentIndex > 0 && (
            <button
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-white shadow-md p-3 rounded-full hover:bg-gray-200 transition"
              aria-label="Previous"
            >
              <FaChevronLeft size={20} />
            </button>
          )}
          {currentIndex < Math.max(0, reviews.length - perView) && (
            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-white shadow-md p-3 rounded-full hover:bg-gray-200 transition"
              aria-label="Next"
            >
              <FaChevronRight size={20} />
            </button>
          )}
        </div>
      )}

      {/* MODAL */}
      {selectedReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md md:max-w-3xl flex flex-col md:flex-row relative overflow-hidden">
            <button
              onClick={() => setSelectedReview(null)}
              className="absolute top-3 right-3 rounded-full w-8 h-8 flex items-center justify-center bg-gray-200"
              aria-label="Close"
            >
              \u2715
            </button>

            <div
              className="w-full md:w-1/2 relative flex items-center justify-center bg-black"
              style={getAspectRatioStyle(config.imageRatio)}
            >
              {selectedReview.images?.length ? (
                <img
                  src={selectedReview.images[0]}
                  alt="review"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              ) : (
                <div className="text-gray-400">No image</div>
              )}
            </div>

            <div
              className="w-full md:w-1/2 p-6 flex flex-col"
              style={{
                height: config.cardHeight?.desktop || "500px",
                background: config.colors.textBackground || "#FFFFFF",
                color: config.colors.text || "#000000",
              }}
            >
              <div className="flex items-center gap-1">
                <h3
                  className="text-lg font-semibold"
                  style={{ color: config.colors.reviewerName || "#000000" }}
                >
                  {selectedReview.user}
                </h3>
                {selectedReview.verified && <MdVerified size={18} style={{ color: "#000000" }} />}
              </div>

              <div className="flex items-center my-2">
                {Array.from({ length: Math.max(1, selectedReview.rating || 5) }).map((_, i) => (
                  <FaStar key={i} className="text-xl" style={{ color: "#EBBF20" }} />
                ))}
              </div>

              <p className="mb-4 leading-relaxed">{selectedReview.text}</p>

              {(selectedReview.product || selectedReview.productUrl) && (
                <>
                  <hr className="border-gray-200 my-4" />
                  <div className="mt-auto flex items-center gap-4">
                    <img
                      src={selectedReview.images?.[0]}
                      alt={selectedReview.product || "product"}
                      className="w-14 h-14 rounded-md object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-semibold capitalize">
                        {(selectedReview.product || "Product").toString().slice(0, 60)}
                      </p>
                      {selectedReview.productUrl ? (
                        <a
                          href={selectedReview.productUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block mt-2 px-4 py-2 border rounded-md bg-gray-100 hover:bg-gray-200 transition"
                        >
                          View Product
                        </a>
                      ) : (
                        <button
                          disabled
                          className="inline-block mt-2 px-4 py-2 border rounded-md bg-gray-100 cursor-not-allowed opacity-70"
                          title="Product link not available"
                        >
                          View Product
                        </button>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReviewsCarousel;
