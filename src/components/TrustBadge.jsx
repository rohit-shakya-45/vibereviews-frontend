import React, { useState } from "react";
import ProductReviewsWidget from "./ProductReviewsWidget"; // ✅ import

const TrustBadge = ({
  rating = 4.9,
  count = 28,
  label = "Customer Reviews",
  layout = "horizontal",
  align = "center",
  color = "default",
  showIcon = true,
  showRating = true,
  showCount = true,
  showBranding = true,
  openOnClick = true,
}) => {
  const [isOpen, setIsOpen] = useState(false); // ✅ modal state

  const layoutClasses = {
    horizontal: "flex-col items-center gap-2",
    vertical: "flex-col items-start gap-2",
    single: "flex-row items-center gap-3",
  };

  const alignClasses = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  };

  const scheme = {
    default: {
      bg: "bg-white",
      text: "text-gray-900",
      icon: "text-yellow-400",
      brandingBg: "bg-gray-900",
      brandingText: "text-white",
    },
    alt: {
      bg: "bg-gray-50",
      text: "text-gray-800",
      icon: "text-yellow-400",
      brandingBg: "bg-blue-600",
      brandingText: "text-white",
    },
    inverted: {
      bg: "bg-gray-900",
      text: "text-white",
      icon: "text-yellow-300",
      brandingBg: "bg-white",
      brandingText: "text-gray-900",
    },
  }[color];

  const handleClick = () => {
    if (openOnClick) setIsOpen(true);
  };

  return (
    <>
      <div className={`w-full flex ${alignClasses[align]}`}>
        <div
          onClick={handleClick}
          className={`group w-fit rounded-xl overflow-hidden border shadow-sm transition hover:shadow-md cursor-pointer ${scheme.bg} ${scheme.text}`}
        >
          {/* Main Content */}
          <div className={`flex ${layoutClasses[layout]} px-4 py-3`}>
            {/* Stars + Rating */}
            <div className="flex items-center gap-2">
              {showIcon && (
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className={`w-5 h-5 ${scheme.icon}`} />
                  ))}
                </div>
              )}
              {showRating && (
                <span className="text-lg font-bold">
                  {rating.toFixed(1)}
                </span>
              )}
              <span className="text-sm opacity-70">/5</span>
            </div>

            {/* Review Count */}
            {showCount && (
              <div className="text-base font-semibold text-gray-800 dark:text-white">
                {count} reviews
              </div>
            )}
          </div>

          {/* Branding Footer */}
          {showBranding && (
            <div
              className={`w-full text-center text-xs font-medium px-4 py-2 ${scheme.brandingBg} ${scheme.brandingText}`}
            >
              Powered by <span className="font-bold">VibeReviews</span>
            </div>
          )}
        </div>
      </div>

      {/* ✅ Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>
            <ProductReviewsWidget /> {/* 🟢 Actual Reviews */}

            <div className="mt-4 text-right">
              <button
                onClick={() => setIsOpen(false)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const StarIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 .9l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 16.97 5.82 19.9 7 13.03 2 8.16l6.91-1L12 .9z" />
  </svg>
);

export default TrustBadge;
