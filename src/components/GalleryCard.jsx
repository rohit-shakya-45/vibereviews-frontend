import React from "react";
import { FaStar } from "react-icons/fa";
import { MdVerified } from "react-icons/md";

export default function GalleryCard({ item }) {
  const { user, images = [], rating = 0, verified } = item;

  return (
    <div className="bg-white rounded-[32px] shadow-md overflow-hidden cursor-pointer">
      <div className="relative">
        <img
          src={images[0]}
          alt={user}
          className="w-full h-[320px] object-cover rounded-[32px]"
        />

        {/* Overlay at bottom with centered content */}
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent text-white py-4 rounded-b-[32px] text-center">
          <div className="text-sm font-medium">
            {user}
            {verified && (
              <MdVerified className="inline ml-1 text-green-400 text-base align-middle" />
            )}
          </div>

          <div className="mt-1 flex justify-center gap-1 text-yellow-400 text-sm">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className={i < rating ? "opacity-100" : "opacity-30"} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
