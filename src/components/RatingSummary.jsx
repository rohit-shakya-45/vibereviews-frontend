// frontend/src/components/RatingSummary.jsx
import React from "react";
import { FaStar } from "react-icons/fa";

function RatingSummary({ reviews }) {
  if (!reviews || reviews.length === 0) return null;

  const avgRating =
    reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  return (
    <div className="bg-white shadow rounded-lg p-6 mb-6 flex max-w-4xl">
      {/* Left Side */}
      <div className="w-1/3 text-center border-r pr-6">
        <h2 className="text-4xl font-bold text-gray-900">
          {avgRating.toFixed(1)}
        </h2>
        <p className="text-gray-600 text-sm">{reviews.length} Reviews</p>
        <div className="flex justify-center text-yellow-500 my-2">
          {Array(Math.round(avgRating))
            .fill(0)
            .map((_, i) => (
              <FaStar key={i} />
            ))}
        </div>
        <a
          href="#"
          className="text-blue-600 text-sm underline hover:text-blue-800"
        >
          Export to .csv
        </a>
      </div>

      {/* Right Side */}
      <div className="w-2/3 pl-6">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = reviews.filter((r) => r.rating === star).length;
          const percent = ((count / reviews.length) * 100).toFixed(0);
          return (
            <div key={star} className="flex items-center mb-2">
              <span className="w-6 text-sm text-gray-800">{star}★</span>
              <div className="flex-1 bg-gray-200 rounded h-2 mx-2">
                <div
                  className="bg-black h-2 rounded"
                  style={{ width: `${percent}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-800">{percent}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RatingSummary;
