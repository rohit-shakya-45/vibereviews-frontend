import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ReviewFormTemplates() {
  const [templates, setTemplates] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/api/templates")
      .then(res => setTemplates(res.data))
      .catch(err => console.error("Error fetching templates:", err));
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f6f8] px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Choose a Review Form Template</h1>
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-200 text-sm px-4 py-2 rounded-xl hover:bg-gray-300"
        >
          ← Back
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {templates.map((template) => (
          <div
            key={template._id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer flex flex-col"
          >
            <img
              src={`https://via.placeholder.com/300x200?text=${encodeURIComponent(template.name)}`}
              alt={template.name}
              className="w-full h-44 object-cover rounded-t-lg"
            />
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-1">{template.name}</h3>
                <p className="text-sm text-gray-500 mb-1">📐 Layout: {template.layout}</p>
                <p className="text-sm text-gray-500">🧾 Fields: {template.fields.join(", ")}</p>
              </div>
              <button
                onClick={() => navigate(`/ReviewFormEditor/${template._id}`)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
              >
                Use Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
