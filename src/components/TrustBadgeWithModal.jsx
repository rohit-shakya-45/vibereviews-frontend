import React, { useState } from "react";
import TrustBadge from "./TrustBadge";
import ProductReviewsWidget from "./ProductReviewsWidget";

const TrustBadgeWithModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* 🟨 Floating Trust Badge */}
      <div className="fixed top-1/3 right-10 z-50">
        <TrustBadge
          openOnClick={true}
          onOpen={() => setIsOpen(true)}
          rating={4.9}
          count={28}
          layout="single"
          color="default"
          align="right"
        />
      </div>

      {/* ✅ Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>

            {/* ✅ Reviews Component */}
            <ProductReviewsWidget />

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

export default TrustBadgeWithModal;
