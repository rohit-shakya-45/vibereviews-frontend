import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";

const ProductGroupManager = () => {
  const [step, setStep] = useState(1);

  return (
    <>
      {step === 1 && (
        <div className="min-h-screen bg-[#fbe9e7] flex items-center justify-center px-4">
          <div className="text-center max-w-xl bg-transparent p-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Creating a VibeReviews Product Group
            </h1>
            <p className="text-gray-700 mb-8">
              Click <strong>"Get Started"</strong> to follow our interactive guide
            </p>
            <button
              className="bg-green-700 text-white px-6 py-3 rounded-lg text-base font-semibold shadow-lg hover:bg-green-800 transition"
              onClick={() => setStep(2)}
            >
              Get Started
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl p-10 text-center max-w-2xl w-full">
            <img
              src="https://cdn-icons-png.flaticon.com/512/891/891419.png"
              alt="Illustration"
              className="w-20 h-20 mx-auto mb-6 opacity-80"
            />
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Create your first product group
            </h2>
            <p className="text-gray-600 mb-6">
              Group similar products to share reviews between them.
              Perfect for products that are identical or closely related
              but listed on different Shopify pages.
            </p>
            <button
              onClick={() => alert("Add Group Clicked!")}
              className="bg-green-700 text-white px-6 py-2 rounded-md font-medium shadow-md hover:bg-green-800 transition flex items-center justify-center gap-2 mx-auto"
            >
              <FaPlus /> Add Group
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductGroupManager;
