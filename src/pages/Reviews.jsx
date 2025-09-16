import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaStar,
  FaComments,
  FaThLarge,
  FaDownload,
  FaCog,
} from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";

import {
  fetchReviews,
  deleteReview,
  addToCarousel,
  removeFromCarousel,
} from "../services/api";

import ReviewsWidgets from "./ReviewsWidgets";
import ReviewCard from "../components/ReviewCard";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [activeTab, setActiveTab] = useState("manage");
  const [reviewType, setReviewType] = useState("product"); // 👈 NEW (product | store)
  const [prefOpen, setPrefOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (activeTab === "manage" && !loading && reviewType === "product") {
      loadReviews();
    }
  }, [activeTab, loading, reviewType]);

  const loadReviews = async () => {
    try {
      const data = await fetchReviews();
      const withFlags = data.map((r) => ({
        ...r,
        isCarousel: r.isCarousel || false,
      }));
      setReviews(withFlags);
    } catch (err) {
      console.error("❌ Failed to fetch reviews:", err);
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleDelete = async (_id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    try {
      await deleteReview(_id);
      setReviews((prev) => prev.filter((r) => r._id !== _id));
      showToast("Review deleted");
    } catch (error) {
      console.error("❌ Delete failed:", error);
      showToast("Failed to delete review");
    }
  };

  const handleToggleCarousel = async (_id, isCarousel) => {
    try {
      if (isCarousel) {
        await removeFromCarousel(_id);
        setReviews((prev) =>
          prev.map((r) => (r._id === _id ? { ...r, isCarousel: false } : r))
        );
        showToast("Removed from carousel");
      } else {
        await addToCarousel(_id);
        setReviews((prev) =>
          prev.map((r) => (r._id === _id ? { ...r, isCarousel: true } : r))
        );
        showToast("Review added");
      }
    } catch (error) {
      console.error("❌ Toggle carousel failed:", error);
      showToast("Failed to update carousel");
    }
  };

  const tabIcons = {
    manage: <FaComments className="inline-block mr-2" />,
    widgets: <FaThLarge className="inline-block mr-2" />,
    import: <FaDownload className="inline-block mr-2" />,
    preferences: <FaCog className="inline-block mr-2" />,
  };

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
      : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-white">
        <img src="/img/logo.gif" alt="Loading..." className="w-32 h-32" />
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* --------- Top Navigation Tabs --------- */}
      <div className="flex items-center gap-6 border-b pb-3 mb-6 relative">
        {["manage", "widgets", "import"].map((tab) => (
          <button
            key={tab}
            onClick={() =>
              tab === "import" ? navigate("/ImportReviews") : setActiveTab(tab)
            }
            className={`px-4 py-2 rounded font-medium flex items-center ${
              activeTab === tab
                ? "bg-green-100 text-green-700"
                : "text-gray-600 hover:text-black"
            }`}
          >
            {tabIcons[tab]}
            {tab === "manage" && "Manage Reviews"}
            {tab === "widgets" && "Reviews Widgets"}
            {tab === "import" && "Import Reviews"}
          </button>
        ))}

        {/* Preferences Dropdown */}
        <div className="relative">
          <button
            onClick={() => setPrefOpen(!prefOpen)}
            className="px-4 py-2 rounded font-medium text-gray-600 hover:text-black flex items-center"
          >
            {tabIcons.preferences} Preferences ▾
          </button>

          {prefOpen && (
            <div className="absolute mt-2 w-64 bg-white border rounded-lg shadow-lg z-50">
              {[
                "Emails and scheduling",
                "Review form",
                "Discounts",
                "Publishing reviews",
                "Review link & QR code",
                "Product groups",
                "General",
              ].map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (opt === "Review form") {
                      navigate("/Template");
                    } else if (opt === "Emails and scheduling") {
                      navigate("/EmailsScheduling");
                    } else if (opt === "Discounts") {
                      navigate("/Discounts");
                    } else if (opt === "Publishing reviews") {
                      navigate("/PublishingReviewsAdvanced");
                    } else if (opt === "Review link & QR code") {
                      navigate("/ReviewLinkQR");
                    } else if (opt === "Product groups") {
                      navigate("/ProductGroupManager");
                    } else if (opt === "General") {
                      navigate("/GeneralPreferences");
                    }
                  }}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  {opt}
                  {opt === "Review link & QR code" && (
                    <span className="ml-2 text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded">
                      New
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* --------- Product vs Store Reviews Tabs --------- */}
      {activeTab === "manage" && (
        <div className="mb-6 flex gap-3">
          <button
            onClick={() => setReviewType("product")}
            className={`px-4 py-2 rounded-full border ${
              reviewType === "product"
                ? "bg-white shadow-sm text-gray-900"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Product reviews
          </button>
          <button
            onClick={() => setReviewType("store")}
            className={`px-4 py-2 rounded-full border ${
              reviewType === "store"
                ? "bg-white shadow-sm text-gray-900"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Store reviews
          </button>
        </div>
      )}

      {/* --------- Manage Reviews Content --------- */}
      {activeTab === "manage" && reviewType === "product" && (
        <div className="space-y-6">
          {reviews.length === 0 && (
            <div className="text-center py-10 text-gray-500 bg-white shadow rounded-lg">
              <p className="text-lg font-medium">No product reviews yet</p>
              <p className="text-sm">Be the first one to add a review!</p>
            </div>
          )}

          {reviews.length > 0 && (
            <div className="bg-white shadow rounded-lg p-6 mb-6 flex max-w-5xl">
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
          )}

          {reviews.map((review) => (
            <ReviewCard
              key={review._id}
              review={review}
              handleDelete={handleDelete}
              handleToggleCarousel={handleToggleCarousel}
              cardWidth="max-w-3xl"
              mediaWidth="w-64"
              mediaHeight="h-74"
            />
          ))}
        </div>
      )}

      {/* --------- Store Reviews Empty State --------- */}
      {activeTab === "manage" && reviewType === "store" && (
        <div className="text-center py-16 text-gray-500 bg-white shadow rounded-lg">
          <div className="mx-auto mb-6 h-24 w-24 rounded-2xl bg-pink-50 flex items-center justify-center">
            <span className="text-3xl">🛸</span>
          </div>
          <p className="text-lg font-medium">No store reviews yet</p>
          <p className="text-sm">Once customers review your store experience, they’ll appear here.</p>
        </div>
      )}

      {/* --------- Widgets Tab --------- */}
      {activeTab === "widgets" && <ReviewsWidgets />}

      {/* --------- Toast --------- */}
      {toast && (
        <div
          className="fixed bottom-8 left-1/2 transform -translate-x-1/2 
                     bg-black text-white px-5 py-2 rounded-full shadow-lg 
                     flex items-center gap-2"
        >
          <div className="bg-white text-black w-5 h-5 flex items-center justify-center rounded-full text-xs">
            ✔
          </div>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default Reviews;
