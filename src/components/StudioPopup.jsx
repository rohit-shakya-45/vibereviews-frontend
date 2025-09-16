import React, { useEffect, useState } from "react";
import StudioEditor from "../pages/StudioEditorPage";
import { X } from "lucide-react";

const StudioPopup = ({ review, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (review) {
      // smooth fade-in
      const t = setTimeout(() => setVisible(true), 100);
      return () => clearTimeout(t);
    }
  }, [review]);

  // Optional: close on ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!review) return null;

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Full-viewport container */}
      <div className="relative w-full h-full bg-white overflow-auto shadow-lg">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 p-2 rounded-full z-50"
          aria-label="Close Studio"
          title="Close"
        >
          <X />
        </button>

        {/* Pass review via prop */}
        <StudioEditor passedReview={review} />
      </div>
    </div>
  );
};

export default StudioPopup;
