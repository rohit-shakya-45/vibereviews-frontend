// frontend/src/pages/ReviewsWidgets.jsx
import React from "react";

const widgets = [
  {
    title: "Product Reviews Widget",
    desc: "Convert visitors into buyers with an eye-catching gallery showcasing your reviews.",
    btn: "Customize",
    img: "/img/product-reviews-widget.webp",
    bg: "bg-[#FFDDD2]",
  },
  {
    title: "Star Rating Widget",
    desc: "Display your product rating icons at the top of your product pages.",
    btn: "Add to theme",
    img: "/img/rating-widget.webp",
    bg: "bg-[#FFE5B4]",
  },
  {
    title: "Pop-up Widget",
    desc: "Spotlight relevant reviews with a subtle popup on your product page.",
    btn: "Activate",
    img: "/img/pop-up-widget.webp",
    bg: "bg-[#004643] text-white",
  },
  {
    title: "Dynamic Carousel Widget",
    desc: "Bring top photo/video reviews to life in a sleek carousel.",
    btn: "Add to theme",
    img: "/img/dynamic-carousel-widget.webp",
    bg: "bg-[#D9F0FF]",
  },
  {
    title: "Reviews Sidebar Widget",
    desc: "Easy access to all reviews via a sticky sidebar on your site.",
    btn: "Activate",
    img: "/img/reviews-sidebar-widget.webp",
    bg: "bg-[#F5E6CC]",
  },
  {
    title: "Loox Trust Badge",
    desc: "Add a badge showing your store's total collected reviews and avg rating.",
    btn: "Add to theme",
    img: "/img/trust-badge-widget.webp",
    bg: "bg-[#E5E5E5]",
  },
  {
    title: "Snippets Widget",
    desc: "Show key customer feedback snippets instantly for more trust.",
    btn: "Add to theme",
    img: "/img/snippets-widget.webp",
    bg: "bg-[#FFF2F2]",
  },
  {
    title: "Happy Customers Page",
    desc: "Standalone page showing all your reviews in one place.",
    btn: "Learn more",
    img: "/img/happy-customers-page.webp",
    bg: "bg-[#F3E8FF]",
  },
  {
    title: "Video Slider Widget",
    desc: "Powerful video review slider to showcase customer stories.",
    btn: "Add to theme",
    img: "/img/video-slider.webp",
    bg: "bg-[#FFF6E0]",
  },
  {
    title: "Cards Carousel Widget",
    desc: "Carousel of review cards with text + stars.",
    btn: "Add to theme",
    img: "/img/cards-carousel-widget.webp",
    bg: "bg-[#E6FFFA]",
  },
  {
    title: "Testimonials Carousel Widget",
    desc: "Dynamic text-only testimonials carousel.",
    btn: "Add to theme",
    img: "/img/testimonials-carousel-widget.webp",
    bg: "bg-[#FFF1E6]",
  },
  {
    title: "Gallery Carousel Widget",
    desc: "Dynamic photo/video reviews carousel for product pages.",
    btn: "Add to theme",
    img: "/img/gallery-carousel-widget.webp",
    bg: "bg-[#E0F7FA]",
  },
  {
    title: "Cart Reviews Widget",
    desc: "Show ratings & reviews on the cart page to reduce abandonment.",
    btn: "Add to theme",
    img: "/img/cart-reviews-widget.webp",
    bg: "bg-[#FFEBEE]",
  },
  {
    title: "Floating Product Reviews Widget",
    desc: "Floating reviews popup users can browse without leaving page.",
    btn: "Customize",
    img: "/img/floating-product-reviews-widget.webp",
    bg: "bg-[#F1F8E9]",
  },
];

function ReviewsWidgets() {
   return (
    // ✅ Full Section Dark Background
    <div className="bg-gray-200 min-h-screen p-10">
      <h2 className="text-3xl font-bold mb-8 text-white text-center">
        {/* Reviews Widgets */}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {widgets.map((widget, i) => (
          <div
            key={i}
            className="border rounded-xl shadow-lg bg-white overflow-hidden hover:shadow-2xl transition"
          >
            {/* ✅ Image with Colored Background */}
            <div
              className={`h-48 w-full flex items-center justify-center ${widget.bg}`}
            >
              <img
                src={widget.img}
                alt={widget.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* ✅ Text Section */}
            <div className="p-5">
              <h3 className="font-semibold text-lg mb-2 text-gray-900">
                {widget.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">{widget.desc}</p>

              {/* ✅ Action Button */}
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 text-sm">
                  {widget.btn}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReviewsWidgets;
