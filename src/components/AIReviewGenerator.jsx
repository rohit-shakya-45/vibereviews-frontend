import React, { useState } from "react";
import { generateAIReview } from "../services/api";

function AIReviewGenerator({ onGenerate }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(null);
  const [message, setMessage] = useState("");

  const handleGenerateReview = async () => {
    if (!prompt.trim()) {
      setMessage("⚠️ Please enter something so we can generate a review.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const result = await generateAIReview(prompt);

      const safeData = result?.data || {
        name: "AI Customer",
        rating: 5,
        review: "No review generated.",
        image: "https://source.unsplash.com/400x400/?jewelry",
      };

      setGenerated(safeData);
      onGenerate && onGenerate(safeData);
      setMessage("✅ Review generated successfully!");
    } catch (err) {
      console.error("❌ Error:", err);
      setMessage("❌ There was a problem generating the review with AI.");
    }

    setLoading(false);
  };

  const handleReset = () => {
    setGenerated(null);
    setPrompt("");
    setMessage("");
  };

  const renderStars = (rating) => {
    return Array(rating).fill(0).map((_, i) => (
      <span key={i} className="text-yellow-400 text-lg">⭐</span>
    ));
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">🤖 AI Review Generator</h2>

      {message && (
        <div className="mb-3 text-sm text-blue-700 bg-blue-100 px-3 py-2 rounded">
          {message}
        </div>
      )}

      <textarea
        className="w-full p-3 border rounded text-gray-800 mb-3"
        placeholder="Example: 'Generate Touchtry Review...'"
        rows="4"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <div className="flex gap-3">
        <button
          onClick={handleGenerateReview}
          disabled={loading || !prompt.trim()}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded transition disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Review"}
        </button>

        {generated && (
          <button
            onClick={handleReset}
            className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded"
          >
            Reset
          </button>
        )}
      </div>

      {/* ✅ Stylish Card Layout for Generated Review */}
      {generated && (
        <div className="mt-6 bg-white shadow-md flex flex-col overflow-hidden hover:shadow-lg transition rounded-xl max-w-sm mx-auto">
          {/* Image */}
         <div className="w-full h-48 bg-gray-100 overflow-hidden rounded-t-xl">
  <img
    src={generated.image || "https://source.unsplash.com/400x400/?face"}
    alt="Generated AI User"
    className="w-full h-full object-cover"
  />
</div>



          {/* Stars */}
          <div className="flex justify-center mt-3">
            {renderStars(generated.rating)}
          </div>

          {/* Text Section */}
          <div className="p-4 text-center">
            <h3 className="text-lg font-semibold text-gray-800">
              {generated.name} <span className="text-purple-500 text-sm ml-1">[AI]</span>
            </h3>
            <p className="text-sm text-gray-600 mt-2 italic">
              “{generated.review}”
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default AIReviewGenerator;
