// src/pages/Upsells.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { FaStar, FaCheckCircle } from "react-icons/fa";

export default function Upsells() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/reviews")
      .then((res) => setReviews(res.data))
      .catch((err) => console.error("❌ Failed to load reviews:", err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-center mb-6">
        Customer Reviews Carousel
      </h2>

      <Swiper
        slidesPerView={3}
        spaceBetween={20}
        navigation
        modules={[Navigation]}
      >
        {reviews.map((r) => (
          <SwiperSlide key={r.id}>
            <div className="p-4 border rounded bg-white shadow hover:shadow-lg transition cursor-pointer">
              {/* ✅ Image (first image or fallback) */}
              <img
                src={r.images && r.images.length > 0 ? r.images[0] : "https://via.placeholder.com/200"}
                alt={r.product}
                className="w-full h-40 object-cover mb-3 rounded"
              />

              {/* ✅ Product + Rating */}
              <h3 className="font-bold text-lg mb-1">{r.product}</h3>
              <div className="flex items-center text-yellow-500 mb-2">
                {Array(r.rating).fill(0).map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* ✅ Review Text */}
              <p className="text-sm text-gray-700 mb-3 line-clamp-3">{r.text}</p>

              {/* ✅ User + Verified Badge */}
              <p className="text-sm font-semibold flex items-center gap-2">
                {r.user}
                {r.verified && (
                  <span className="text-green-600 flex items-center text-xs">
                    <FaCheckCircle className="mr-1" /> Verified purchase
                  </span>
                )}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
