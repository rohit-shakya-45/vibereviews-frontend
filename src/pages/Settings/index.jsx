import React, { useState, useRef, useEffect } from "react";
import * as FaIcons from "react-icons/fa";
import { Link } from "react-router-dom";
const allIconKeys = [
  "FaStar", "FaHeart", "FaGem", "FaFire", "FaCrown", "FaShieldAlt", "FaAppleAlt", "FaAnchor", "FaBell", "FaBolt",
  "FaCloud", "FaCoffee", "FaCube", "FaFeather", "FaGift", "FaGlobe", "FaGrinStars", "FaKey", "FaLeaf", "FaLightbulb",
  "FaLock", "FaMagic", "FaMedal", "FaMoon", "FaMusic", "FaPaw", "FaRocket", "FaSnowflake", "FaSmile", "FaStarHalfAlt",
  "FaSun", "FaTrophy", "FaUser", "FaWrench", "FaBug", "FaDatabase", "FaGlasses", "FaHandPeace", "FaIceCream", "FaIndustry",
  "FaLemon", "FaMap", "FaMicrophone", "FaPaintBrush", "FaPaperPlane", "FaPenFancy", "FaPlane", "FaRobot", "FaShapes",
  "FaShip", "FaShoppingBag", "FaSitemap", "FaSkull", "FaThumbsUp", "FaTooth", "FaTree", "FaUmbrella", "FaUtensils", "FaWallet"
];

export default function Settings() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [starColor, setStarColor] = useState("#EBBF20");
  const [cornerStyle, setCornerStyle] = useState("rounded");
  const [font, setFont] = useState("Default");
  const [hideBranding, setHideBranding] = useState(false);
  const [iconDropdown, setIconDropdown] = useState(false);
  const [selectedIconKey, setSelectedIconKey] = useState("FaStar");

  const dropdownRef = useRef(null);

  const SelectedIcon = FaIcons[selectedIconKey];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
        setIconDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f7f9] p-6">
      {/* Header Tabs */}
      <div className="flex items-center gap-6 mb-10 text-gray-700">
        {["🎨 Branding", "📦 Orders", "🔌 Integrations"].map((label) => {
  let path = "/";
  if (label.includes("Branding")) path = "/settings";
  if (label.includes("Orders")) path = "/orders";
  if (label.includes("Integrations")) path = "/integrations";

  return (
    <Link
      key={label}
      to={path}
      className="text-sm font-medium px-4 py-2 rounded-full hover:text-black text-gray-500"
    >
      {label}
    </Link>
  );
})}

        {/* General with Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="text-sm font-medium px-4 py-2 rounded-full hover:text-black text-gray-500 flex items-center"
          >
            ⚙️ General
            <svg
              className={`w-4 h-4 ml-1 transition-transform duration-200 ${
                showDropdown ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-52 bg-white border shadow-md rounded-lg z-10">
              {[
                "Email settings",
                "Localization",
                "External domains",
                "Add Loox to your theme",
                "Your plan",
              ].map((item) => (
                <div
                  key={item}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-800"
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <div className="space-y-6 text-sm text-gray-700">
          <div>
            <h3 className="font-semibold">Logo</h3>
            <p>Add your logo to your emails to match your brand</p>
          </div>
          <div>
            <h3 className="font-semibold">Style</h3>
            <p>Customize the look and feel of your reviews, emails, and widgets</p>
          </div>
        </div>

        <div className="col-span-2 space-y-6">
          {/* Upload Logo */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h4 className="text-base font-medium mb-2">
              Upload a logo{" "}
              <span className="text-blue-500 text-xs ml-1">Learn more</span>
            </h4>
            <div className="border rounded-xl p-6 text-center">
              <input type="file" className="hidden" id="logoUpload" />
              <label
                htmlFor="logoUpload"
                className="cursor-pointer bg-black text-white px-5 py-2 rounded-md inline-block"
              >
                Choose a file
              </label>
              <p className="mt-2 text-sm text-gray-500">
                JPG, PNG, WEBP, JPEG, or GIF (Max 15 MB)
              </p>
            </div>
          </div>

          {/* Star Icon and Color */}
          <div className="bg-white rounded-xl p-6 shadow-sm space-y-4">
            <div className="relative" ref={dropdownRef}>
              <label className="text-sm font-medium block mb-1">
                ⭐ Star rating
                <span className="text-blue-500 text-xs ml-1">Learn more</span>
              </label>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIconDropdown(!iconDropdown)}
                  className="flex items-center gap-1 p-2 border rounded-md hover:shadow"
                >
                  <SelectedIcon size={24} color={starColor} />
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      iconDropdown ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <input
                  type="color"
                  value={starColor}
                  onChange={(e) => setStarColor(e.target.value)}
                  className="w-10 h-10 border rounded"
                />
                <input
                  type="text"
                  value={starColor}
                  onChange={(e) => setStarColor(e.target.value)}
                  className="border px-3 py-1 rounded-md w-28"
                />
              </div>

              {iconDropdown && (
                <div className="absolute z-20 mt-3 p-4 grid grid-cols-6 gap-4 bg-white border rounded-xl shadow-lg max-h-[250px] overflow-y-auto">
                  {allIconKeys.map((key) => {
                    const Icon = FaIcons[key];
                    return (
                      <button
                        key={key}
                        onClick={() => {
                          setSelectedIconKey(key);
                          setIconDropdown(false);
                        }}
                        className="hover:bg-gray-100 p-2 rounded"
                      >
                        <Icon size={20} color="#444" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Corner Style */}
            <div>
              <label className="text-sm font-medium block mb-2">
                Corner style
              </label>
              <div className="grid grid-cols-4 gap-3">
                {[
                  "sharp",
                  "slightly-rounded",
                  "rounded",
                  "extra-rounded",
                ].map((style) => (
                  <div
                    key={style}
                    onClick={() => setCornerStyle(style)}
                    className={`p-3 border text-center cursor-pointer rounded-md ${
                      cornerStyle === style
                        ? "border-black"
                        : "border-gray-300"
                    }`}
                  >
                    <div className="text-xl mb-1">◩</div>
                    <div className="text-xs capitalize">
                      {style.replace("-", " ")}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Font Selector */}
            <div>
              <label className="text-sm font-medium mb-1 block">Main font</label>
              <select
                className="border px-4 py-2 rounded-md w-full"
                value={font}
                onChange={(e) => setFont(e.target.value)}
              >
                {[
                  "Poppins",
                  "Inter",
                  "Open Sans",
                  "Montserrat",
                  "Lato",
                  "Roboto",
                  "Raleway",
                  "Playfair Display",
                  "Nunito",
                  "Bebas Neue",
                  "Merriweather",
                  "Pacifico",
                  "DM Sans",
                  "Cabin",
                  "Fira Sans",
                  "Titillium Web",
                  "Arvo",
                  "Teko",
                  "Cairo",
                  "Zilla Slab",
                  "Quicksand",
                  "Heebo",
                  "Barlow",
                  "Asap",
                  "Rubik",
                  "Work Sans",
                  "Mulish",
                  "Hind",
                  "Oswald",
                  "Exo 2",
                  "Space Grotesk",
                  "Archivo",
                ].map((fontName) => (
                  <option key={fontName} value={fontName}>
                    {fontName}
                  </option>
                ))}
              </select>
            </div>

            {/* Branding Toggle */}
            <div className="flex items-center justify-between pt-4 border-t">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={hideBranding}
                  onChange={(e) => setHideBranding(e.target.checked)}
                />
                <span className="text-sm">Hide VibeReviews branding</span>
              </label>
              <button className="text-blue-600 text-sm font-medium border border-blue-600 px-3 py-1 rounded hover:bg-blue-50 transition">
                Upgrade
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
