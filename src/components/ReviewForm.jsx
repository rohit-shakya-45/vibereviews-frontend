// ✅ Updated ReviewForm with live name + verified icon preview

import React, { useState } from "react";
import { addReview } from "../services/api";
import { FaCheckCircle } from "react-icons/fa";

function ReviewForm({ onSuccess }) {
  const [form, setForm] = useState({
    product: "",
    user: "",
    rating: 5,
    text: "",
    images: [""],
    video: "",
    verified: false,
    isCarousel: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleImageChange = (index, value) => {
    const newImages = [...form.images];
    newImages[index] = value;
    setForm({ ...form, images: newImages });
  };

  const addImageField = () => {
    setForm({ ...form, images: [...form.images, ""] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newReview = {
        product: form.product,
        user: form.user,
        rating: Number(form.rating),
        text: form.text,
        images: form.images.filter((img) => img.trim() !== ""),
        video: form.video,
        verified: form.verified,
        isCarousel: form.isCarousel,
        createdAt: new Date().toISOString(),
      };

      const { review: savedReview } = await addReview(newReview);

      alert("✅ Review Submitted!");

      if (onSuccess) onSuccess(savedReview);

      setForm({
        product: "",
        user: "",
        rating: 5,
        text: "",
        images: [""],
        video: "",
        verified: false,
        isCarousel: false,
      });
    } catch (error) {
      console.error("Error submitting review:", error.response?.data || error);
      alert("❌ Failed to submit review");
    }
  };

  return (
    <div className="p-4 border rounded shadow bg-white">
      <h2 className="text-xl font-bold mb-4">Add Review</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Product */}
        <input
          type="text"
          name="product"
          value={form.product}
          onChange={handleChange}
          placeholder="Product Name"
          className="w-full border px-3 py-2 rounded"
          required
        />

        {/* User */}
        <input
          type="text"
          name="user"
          value={form.user}
          onChange={handleChange}
          placeholder="Your Name"
          className="w-full border px-3 py-2 rounded"
          required
        />

        {/* ✅ Name + Verified Preview */}
        {form.user && (
          <div className="flex items-center gap-2 text-gray-900 font-semibold text-base mt-1">
            <span>{form.user}</span>
            {form.verified && <FaCheckCircle className="text-black text-sm" />}
          </div>
        )}

        {/* Rating */}
        <input
          type="number"
          name="rating"
          value={form.rating}
          onChange={handleChange}
          min="1"
          max="5"
          className="w-full border px-3 py-2 rounded"
          required
        />

        {/* Review Text */}
        <textarea
          name="text"
          value={form.text}
          onChange={handleChange}
          placeholder="Write your review..."
          className="w-full border px-3 py-2 rounded"
          required
        />

        {/* Images */}
        <div>
          <label className="font-semibold">Images:</label>
          {form.images.map((img, idx) => (
            <input
              key={idx}
              type="text"
              value={img}
              onChange={(e) => handleImageChange(idx, e.target.value)}
              placeholder={`Image URL ${idx + 1}`}
              className="w-full border px-3 py-2 rounded mt-1"
            />
          ))}
          <button
            type="button"
            onClick={addImageField}
            className="mt-2 px-3 py-1 bg-blue-500 text-white rounded"
          >
            + Add More Images
          </button>
        </div>

        {/* Video */}
        <input
          type="text"
          name="video"
          value={form.video}
          onChange={handleChange}
          placeholder="Video URL"
          className="w-full border px-3 py-2 rounded"
        />

        {/* Verified */}
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="verified"
            checked={form.verified}
            onChange={handleChange}
          />
          <span>Verified Purchase</span>
        </label>

        {/* Show in Carousel */}
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="isCarousel"
            checked={form.isCarousel}
            onChange={handleChange}
          />
          <span>Show in Carousel</span>
        </label>

        <button
          type="submit"
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
}

export default ReviewForm;
