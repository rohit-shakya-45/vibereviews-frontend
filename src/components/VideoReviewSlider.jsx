import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
  FaPause,
  FaStar,
} from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// ✅ Extended check: is direct video or Google Drive/Dropbox direct?
const isDirectVideo = (url = "") =>
  /\.(mp4|webm|ogg)(\?.*)?$/i.test((url || "").trim()) ||
  /drive\.google\.com\/uc\?export=download/i.test(url) ||
  /dropbox\.com\/.*\?dl=1/i.test(url);

// ✅ Use correct backend port (React = :3000, backend = :5000)
const API_BASE = import.meta?.env?.VITE_API_BASE || "http://localhost:5000";
const proxied = (url = "") => `${API_BASE}/api/proxy-video?url=${encodeURIComponent(url)}`;

function VideoCard({ rev }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const direct = isDirectVideo(rev.video);
  const vRef = useRef(null);

  useEffect(() => {
    const el = vRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !el.paused) {
          el.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    if (!direct) return;
    const el = vRef.current;
    if (!el) return;
    if (el.paused) {
      el
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-md bg-black">
      {/* MEDIA */}
      {direct ? (
        <video
          ref={vRef}
          className="w-full h-[460px] object-cover"
          src={proxied(rev.video)}
          playsInline
          muted
          controls={false}
          preload="auto"
          onError={() =>
            setErrMsg("वीडियो लोड नहीं हो रहा (URL/host ब्लॉक या फ़ाइल direct नहीं)।")
          }
          onClick={togglePlay}
        >
          <source src={proxied(rev.video)} type="video/mp4" />
        </video>
      ) : (
        <iframe
          className="w-full h-[460px] bg-black"
          src={rev.video}
          title={rev.user || "video"}
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="no-referrer"
        />
      )}

      {/* Play/Pause overlay */}
      {direct && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 m-auto flex items-center justify-center text-white/90 hover:text-white"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          <span className="bg-black/35 hover:bg-black/45 rounded-full w-16 h-16 md:w-20 md:h-20 grid place-items-center">
            {isPlaying ? (
              <FaPause className="text-2xl md:text-3xl" />
            ) : (
              <FaPlay className="text-2xl md:text-3xl ml-1" />
            )}
          </span>
        </button>
      )}

      {/* Error ribbon */}
      {errMsg && (
        <div className="absolute top-2 left-2 right-2 text-xs bg-red-500/90 text-white px-2 py-1 rounded">
          {errMsg}
        </div>
      )}

      {/* Bottom: name + verified + stars */}
      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 via-black/40 to-transparent text-white">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <span className="truncate max-w-[75%]">{rev.user}</span>
          {rev.verified && <FaCheckCircle className="text-green-400" title="Verified Purchase" />}
        </div>
        <div className="mt-1 flex items-center gap-1">
          {Array.from({ length: Math.max(0, Math.min(5, Number(rev.rating) || 0)) }).map(
            (_, i) => (
              <FaStar key={i} className="text-[15px]" style={{ color: "#C0C0C0" }} />
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default function VideoReviewSlider() {
  const [videoReviews, setVideoReviews] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get(`${API_BASE}/api/videoreviews`);
        setVideoReviews(data.filter((v) => v?.isCarousel && v?.video));
      } catch (e) {
        console.error("Video reviews fetch error:", e?.message || e);
      }
    })();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        🎬 Customer Video Reviews
      </h2>

      <div className="relative">
        <Swiper
          modules={[Navigation]}
          spaceBetween={24}
          navigation={{ nextEl: ".swiper-next", prevEl: ".swiper-prev" }}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          grabCursor
        >
          {videoReviews.map((rev) => (
            <SwiperSlide key={rev._id}>
              <VideoCard rev={rev} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows */}
        <button
          className="swiper-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-50 shadow rounded-full w-10 h-10 flex items-center justify-center"
          aria-label="Previous"
        >
          <FaChevronLeft />
        </button>
        <button
          className="swiper-next absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-50 shadow rounded-full w-10 h-10 flex items-center justify-center"
          aria-label="Next"
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}
