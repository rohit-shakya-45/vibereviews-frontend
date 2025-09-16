import React, { useState, useEffect, useRef } from "react";
import Sentiment from "sentiment";
import {
  FaStar,
  FaCheckCircle,
  FaEllipsisV,
  FaFacebook,
  FaPinterest,
  FaClock,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import StudioPopup from "./StudioPopup"; // ⬅️ path adjust if needed


const sentimentAnalyzer = new Sentiment();

function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function getSentimentEmoji(text) {
  const result = sentimentAnalyzer.analyze(text || "");
  const score = result.score;
  if (score > 1) return { emoji: "😊", label: "Happy", color: "text-green-600" };
  if (score < -1) return { emoji: "😞", label: "Disappointed", color: "text-red-600" };
  return { emoji: "😐", label: "Okay", color: "text-yellow-600" };
}

export default function ReviewCard({
  review,
  handleDelete,
  handleToggleCarousel,
  cardWidth = "max-w-5xl",
  mediaWidth = "w-64",
  mediaHeight = "h-64",
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [timeLabel, setTimeLabel] = useState(
    review.createdAt ? timeAgo(review.createdAt) : "just now"
  );
  const [expanded, setExpanded] = useState(false);

  // ✅ Studio popup states
  const [showStudio, setShowStudio] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const delayTimerRef = useRef(null);

  useEffect(() => {
    if (!review.createdAt) return;
    const interval = setInterval(() => {
      setTimeLabel(timeAgo(review.createdAt));
    }, 60000);
    return () => clearInterval(interval);
  }, [review.createdAt]);

  useEffect(() => {
    return () => {
      if (delayTimerRef.current) clearTimeout(delayTimerRef.current);
    };
  }, []);

  const sentiment = getSentimentEmoji(review.text);

  const displayText =
    !expanded && review.text && review.text.length > 150
      ? review.text.slice(0, 150) + "..."
      : review.text;

  const handleOpenStudio = () => {
    // Avoid stacking timers
    if (preparing || showStudio) return;
    setPreparing(true);
    delayTimerRef.current = setTimeout(() => {
      setPreparing(false);
      setShowStudio(true);
    }, 3500); // ~3.5s
  };

  return (
    <>
      <div
        className={`flex bg-white shadow rounded-lg border relative p-4 mx-auto ${cardWidth} min-h-[320px]`}
      >
        <div className="absolute -left-4 top-6 bg-green-500 text-white w-8 h-8 flex items-center justify-center rounded-full shadow">
          ✔
        </div>

        <div className="flex-1 pr-6 flex flex-col">
          <div className="mb-1">
            <span className="font-bold text-blue-700 uppercase">
              {review.user}
            </span>{" "}
            about{" "}
            <span className="font-bold text-blue-600 cursor-pointer hover:underline">
              {review.product}
            </span>
            <div className="text-xs text-gray-500">Display name: {review.user}</div>
          </div>

          <div className="flex items-center gap-2 text-sm mb-1 text-gray-600">
            <div className="flex text-red-500">
              {Array(review.rating)
                .fill(0)
                .map((_, i) => (
                  <FaStar key={i} />
                ))}
            </div>
            <span>·</span>
            <span className="flex items-center gap-1 text-gray-500">
              <FaClock className="text-gray-400" />
              {timeLabel}
            </span>
            {review.verified && (
              <>
                <span>·</span>
                <FaCheckCircle className="text-green-500" />
                <span>Verified purchase</span>
              </>
            )}
          </div>

          <div className={`text-sm font-medium mb-1 ${sentiment.color}`}>
            {sentiment.emoji} {sentiment.label}
          </div>

          <p className="text-gray-800 mb-2 whitespace-pre-line">{displayText}</p>
          {review.text && review.text.length > 150 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-blue-600 text-sm underline hover:text-blue-800 mb-4 self-start"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}

          <div className="flex items-center gap-3 mt-auto">
            <div className="flex items-center gap-2 mt-2">
              <button className="bg-black text-white px-4 py-1.5 rounded-full text-sm flex items-center gap-2">
                Published ▾
              </button>

              {/* ⬇️ Delay + Popup open */}
              <button
                onClick={handleOpenStudio}
                disabled={preparing}
                className={`px-4 py-1.5 rounded-full text-sm ${
                  preparing
                    ? "bg-gray-200 text-gray-400"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
              >
                {preparing ? "Opening…" : "Open in studio"}
              </button>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-600 bg-white rounded-full p-2 shadow ml-2"
            >
              <FaEllipsisV />
            </button>

            {menuOpen && (
              <div className="absolute left-40 bottom-16 bg-white shadow-lg rounded border w-52 z-30">
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">
                  Reply
                </button>
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">
                  Change product
                </button>
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">
                  Tag as featured
                </button>
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">
                  Remove verified badge
                </button>
                <button
                  onClick={() =>
                    handleToggleCarousel(review._id, review.isCarousel)
                  }
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                >
                  {review.isCarousel ? "Remove from Carousel" : "Add to Carousel"}
                </button>
                <button
                  onClick={() => handleDelete(review._id)}
                  className="block w-full text-left px-4 py-2 hover:bg-red-100 text-sm text-red-600"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="relative flex-shrink-0 flex flex-col items-center">
          <div className={`${mediaWidth} ${mediaHeight}`}>
            {review.video ? (
              <video
                src={review.video}
                controls
                className="w-full h-full rounded object-cover bg-gray-50"
              />
            ) : review.images && review.images.length > 0 ? (
              <img
                src={review.images[0]}
                alt="review-media"
                className="w-full h-full object-cover rounded bg-gray-50"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400 rounded">
                No media
              </div>
            )}
          </div>

          <div className="flex gap-4 mt-2 items-center justify-center">
            <FaXTwitter className="text-black text-xl" />
            <FaFacebook className="text-black text-xl" />
            <FaPinterest className="text-black text-xl" />
          </div>
        </div>
      </div>

      {/* Loader Overlay during delay */}
      {preparing && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow p-5 w-[320px] text-center">
            <div className="mx-auto mb-3 h-10 w-10 rounded-full border-2 border-gray-300 border-t-transparent animate-spin" />
            <div className="font-medium">Preparing Studio…</div>
            <div className="text-xs text-gray-500 mt-1">Loading assets. Please wait ~3–4s</div>
          </div>
        </div>
      )}

      {/* Full-screen Studio popup */}
      {showStudio && (
        <StudioPopup
          review={{
            _id: review._id,
            user: review.user,
            rating: review.rating,
            text: review.text,
            verified: review.verified,
            product: review.product,
            image: review.images?.[0] || "",
            video: review.video || "",
            createdAt: review.createdAt,
          }}
          onClose={() => setShowStudio(false)}
        />
      )}
    </>
  );
}
