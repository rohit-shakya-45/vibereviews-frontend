import React, { useState } from "react";
import {
  FaGoogle,
  FaFacebook,
  FaTwitter,
  FaShippingFast,
  FaEnvelope,
  FaLanguage,
  FaSmile,
} from "react-icons/fa";

const categories = [
  "All Integrations",
  "E-commerce in social",
  "Email marketing & automation",
  "Page builders & themes",
  "Navigation & search",
  "Push, SMS, WhatsApp",
  "Rewards & loyalty",
  "Delivery & order tracking",
  "Translations",
  "Product recommendations",
  "Speed optimization & SEO",
  "Other",
];

const integrations = [
  {
    name: "Shop app",
    description:
      "Display reviews collected from your online store and Shop app across both sales channels",
    icon: "🛍️",
    btn: true,
  },
  {
    name: "Google Shopping",
    description:
      "Display your photo reviews and star ratings on Google Shopping and Product Listing Ads",
    icon: <FaGoogle size={22} color="#EA4335" />,
    btn: false,
  },
  {
    name: "Meta Shops",
    description:
      "Display your photo reviews and star ratings on Facebook and Instagram Shop",
    icon: <FaFacebook size={22} color="#1877F2" />,
    btn: false,
  },
  {
    name: "X",
    description:
      "Connect your X account to VibeReviews to ensure reviews shared on X are linked",
    icon: <FaTwitter size={22} color="black" />,
    btn: true,
  },
  {
    name: "AfterShip",
    description:
      "Schedule review request emails according to actual delivery dates",
    icon: <FaShippingFast size={22} color="#FF6B35" />,
    btn: false,
  },
  {
    name: "Klaviyo",
    description:
      "Use automation flows based on reviews to send requests using Klaviyo",
    icon: <FaEnvelope size={22} color="black" />,
    btn: false,
  },
  {
    name: "Omnisend",
    description:
      "Use automation flows based on positive or negative reviews with Omnisend",
    icon: "📨",
    btn: false,
  },
  {
    name: "Weglot",
    description:
      "Translate your reviews with Weglot and provide a multilingual experience",
    icon: <FaLanguage size={22} color="#444" />,
    btn: false,
  },
  {
    name: "Smile.io",
    description:
      "Reward your customers with Smile.io points for submitting a photo or video review",
    icon: <FaSmile size={22} color="#FFD700" />,
    btn: false,
  },
];

export default function Integrations() {
  const [selectedCategory, setSelectedCategory] = useState("All Integrations");

  return (
    <div className="min-h-screen flex bg-[#FE7743]"> {/* 👈 light SaaS background */}
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-sm p-6">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Search</h2>
        <input
          type="text"
          placeholder="Search integrations..."
          className="w-full mb-6 px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
        <ul className="space-y-2 text-sm">
          {categories.map((cat) => (
            <li
              key={cat}
              className={`px-3 py-2 rounded-md cursor-pointer transition ${
                selectedCategory === cat
                  ? "bg-gray-200 text-black font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-10">
        <h1 className="text-2xl font-semibold mb-8 text-gray-800 flex items-center gap-2">
          🚀 Integrations
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {integrations.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 text-lg">
                  {item.name}
                </h3>
              </div>
              <p className="text-sm text-gray-600 mb-6">{item.description}</p>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-indigo-600 text-sm font-medium hover:underline"
                >
                  Learn more ↗
                </a>
                <button
                  className={`px-4 py-1.5 text-sm rounded-lg font-medium shadow-sm ${
                    item.btn
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Manage
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
