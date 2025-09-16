import React, { useState } from "react";
import axios from "axios";

const VideoReviewForm = () => {
  const [user, setUser] = useState("");
  const [product, setProduct] = useState("");
  const [video, setVideo] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [verified, setVerified] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      user,
      product,
      video,
      text,
      rating,
      verified,
    };

    try {
      const res = await axios.post("http://localhost:5000/api/videoreviews", payload);
      alert("🎉 Video review submitted successfully!");
      setUser("");
      setProduct("");
      setVideo("");
      setText("");
      setRating(5);
      setVerified(false);
    } catch (err) {
      alert("❌ Error: " + err.message);
    }
  };

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">🎥 Submit Video Review</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white shadow-md p-6 rounded-xl">
        <input
          type="text"
          placeholder="Your Name"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="Product Name"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="Video URL (MP4)"
          value={video}
          onChange={(e) => setVideo(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        />
        <textarea
          placeholder="Your Review"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        ></textarea>
        <input
          type="number"
          min={1}
          max={5}
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full border px-3 py-2 rounded"
        />
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={verified}
            onChange={() => setVerified(!verified)}
          />
          <span>Verified Purchase</span>
        </label>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
};

export default VideoReviewForm;
