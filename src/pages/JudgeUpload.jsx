// src/pages/import/JudgeUpload.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const JudgeUpload = () => {
  const navigate = useNavigate();

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    console.log("📁 Uploaded file:", file);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-2xl bg-white shadow-md rounded-2xl p-10 border border-gray-100">
        
        {/* Back Button */}
        <button
          className="text-sm text-gray-500 hover:text-gray-800 mb-6 flex items-center"
          onClick={() => navigate("/ImportReviews")}
        >
          ← Back
        </button>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Upload your reviews file
        </h2>
        <p className="text-gray-500 mb-8">
          Export your <span className="font-semibold text-gray-800">Judge.me</span>{" "}
          reviews and upload the CSV file as is.{" "}
          <a href="#" className="text-blue-600 underline hover:text-blue-800">
            Learn more
          </a>
        </p>

        {/* Upload Area */}
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-gray-400 transition">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 16V4m0 0l-4 4m4-4l4 4M6 20h12"
              />
            </svg>
          </div>

          {/* Instructions */}
          <p className="text-gray-600 mb-5">
            Drag & drop your CSV file here, or
          </p>

          {/* File Button */}
          <label className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg font-medium shadow hover:bg-gray-800 cursor-pointer transition">
            Select File
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Note */}
        <p className="text-xs text-gray-400 mt-6 text-center">
          Only CSV files are supported • Max file size: 10MB
        </p>
      </div>
    </div>
  );
};

export default JudgeUpload;
