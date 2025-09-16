// frontend/src/components/ReviewModal.jsx
import React from "react";
import { FaTimes } from "react-icons/fa";

function ReviewModal({ review, activeImageIndex, onClose }) {
  if (!review) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      {/* ✅ Smaller Fixed Size Modal */}
      <div className="bg-white rounded-xl shadow-lg w-[750px] h-[500px] flex overflow-hidden relative">
        
        {/* Close Btn */}
        <button
          onClick={onClose}
          className="absolute top-3 left-3 text-gray-700 bg-white rounded-full p-2 shadow z-10"
        >
          <FaTimes />
        </button>

        {/* Left Image */}
        <div className="w-1/2 h-full bg-gray-100 flex items-center justify-center">
          <img
            src={review.images[activeImageIndex]}
            alt="review-large"
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Right Content */}
        <div className="w-1/2 h-full p-5 flex flex-col justify-between overflow-hidden">
          <div className="overflow-y-auto">
            <h3 className="font-semibold text-lg">{review.user}</h3>
            {review.verified && (
              <span className="text-green-600 text-sm">✔ Verified purchase</span>
            )}
            <div className="flex text-yellow-500 my-2">
              {Array(review.rating)
                .fill(0)
                .map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
            </div>
            <p className="text-gray-700 leading-relaxed">{review.text}</p>
            <p className="text-sm text-gray-500 mt-2">{review.createdAt}</p>
          </div>

          {/* Bottom Product Link */}
          <div className="flex items-center gap-3 border-t pt-3">
            <img
              src={review.images[0]}
              alt="product-thumb"
              className="w-10 h-10 rounded object-cover"
            />
            <div>
              <p className="font-semibold text-sm">{review.product}</p>
              <button className="mt-1 px-3 py-1 bg-gray-100 rounded-lg text-xs flex items-center gap-2">
                🔗 View product
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReviewModal;
