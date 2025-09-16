import React from "react";
import GalleryCarousel from "../components/GalleryCarousel";

export default function GalleryDemo() {
  return (
    <div className="w-full h-full px-8 py-6 overflow-x-hidden bg-white">
      {/* <h2 className="text-3xl font-semibold mb-6">Customer Gallery</h2> */}
      <GalleryCarousel />
    </div>
  );
}
