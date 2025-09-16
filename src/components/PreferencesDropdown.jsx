import React, { useState } from "react";
import { FaCog } from "react-icons/fa";

function PreferencesDropdown() {
  const [open, setOpen] = useState(false);

  const options = [
    "Emails and scheduling",
    "Review form",
    "Discounts",
    "Publishing reviews",
    "Review link & QR code",
    "Product groups",
    "General",
  ];

  return (
    <div className="relative inline-block text-left">
      {/* ✅ Preferences Button */}
      <button
        onClick={() => setOpen(!open)}
        className="px-4 py-2 flex items-center gap-2 bg-gray-100 hover:bg-gray-200 rounded-md"
      >
        <FaCog /> Preferences
      </button>

      {/* ✅ Dropdown Menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-60 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
          <div className="py-2">
            {options.map((opt, idx) => (
              <button
                key={idx}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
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
        </div>
      )}
    </div>
  );
}

export default PreferencesDropdown;
