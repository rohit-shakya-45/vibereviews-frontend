import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ReviewFormEditor = () => {
  const { id } = useParams();
  const [templateData, setTemplateData] = useState(null);
  const [formLayout, setFormLayout] = useState("rating-first");
  const [fields, setFields] = useState([]);
  const [templateName, setTemplateName] = useState("");

  useEffect(() => {
    const fetchTemplate = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/templates/${id}`);
        const template = res.data;

        setTemplateData(template);
        setTemplateName(template.name);
        setFormLayout(template.layout);
        setFields(template.fields);
      } catch (err) {
        console.error("❌ Error fetching template:", err);
        alert("Template not found or server error.");
      }
    };

    fetchTemplate();
  }, [id]);

  // ✅ Update individual field
  const handleFieldChange = (index, updatedField) => {
    const updatedFields = [...fields];
    updatedFields[index] = updatedField;
    setFields(updatedFields);
  };

  // ✅ Add empty field
  const handleAddField = () => {
    setFields([...fields, { label: "", type: "text", required: false }]);
  };

  // ✅ Remove field
  const handleRemoveField = (index) => {
    const updated = [...fields];
    updated.splice(index, 1);
    setFields(updated);
  };

  // ✅ Save to backend
  const handleSave = async () => {
    try {
      const updatedTemplate = {
        name: templateName,
        layout: formLayout,
        fields
      };

      const res = await axios.put(`http://localhost:5000/api/templates/${id}`, updatedTemplate);
      console.log("✅ Template updated:", res.data);
      alert("Changes saved successfully!");
    } catch (err) {
      console.error("❌ Save error:", err);
      alert("Failed to save. Check console.");
    }
  };

  if (!templateData) {
    return <div className="p-6 text-lg text-red-600">Loading template...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">
        Editing: {templateData.title || templateData.name}
      </h1>

      <div className="flex gap-8">
        {/* Image Preview */}
        <div className="w-1/2">
          <img
            src={`https://via.placeholder.com/400x250?text=Template+${id}`}
            alt="Preview"
            className="rounded-lg shadow-lg"
          />
          <p className="mt-2 text-sm text-gray-500">Preview (static)</p>
        </div>

        {/* Editor Panel */}
        <div className="w-1/2 space-y-4">
          {/* Template Name */}
          <label className="block">
            <span className="text-sm text-gray-700">Template Name</span>
            <input
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="e.g. Basic Form, Rating First"
            />
          </label>

          {/* Layout */}
          <label className="block">
            <span className="text-sm text-gray-700">Form Layout</span>
            <select
              value={formLayout}
              onChange={(e) => setFormLayout(e.target.value)}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="rating-first">Rating First</option>
              <option value="text-first">Text First</option>
              <option value="minimal">Minimal</option>
              <option value="card">Card-Based</option>
            </select>
          </label>

          {/* Fields List */}
          <div>
            <span className="text-sm text-gray-700">Fields</span>
            <div className="space-y-3 mt-2">
              {fields.map((field, index) => (
                <div key={index} className="border border-gray-300 rounded p-3">
                  {/* Label Input */}
                  <input
                    type="text"
                    value={field.label || ""}
                    onChange={(e) =>
                      handleFieldChange(index, { ...field, label: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                    placeholder="Label (e.g. Your Name)"
                  />

                  {/* Type Select */}
                  <select
                    value={field.type || "text"}
                    onChange={(e) =>
                      handleFieldChange(index, { ...field, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                  >
                    <option value="text">Text</option>
                    <option value="textarea">Textarea</option>
                    <option value="star">Star</option>
                    <option value="dropdown">Dropdown</option>
                    <option value="file">File</option>
                  </select>

                  {/* Required Checkbox */}
                  <label className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                    <input
                      type="checkbox"
                      checked={field.required || false}
                      onChange={(e) =>
                        handleFieldChange(index, { ...field, required: e.target.checked })
                      }
                    />
                    <span>Required</span>
                  </label>

                  {/* Remove Button */}
                  <div>
                    <button
                      onClick={() => handleRemoveField(index)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              {/* Add New Field */}
              <button
                onClick={handleAddField}
                className="text-blue-600 text-sm hover:underline"
              >
                + Add Field
              </button>
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewFormEditor;
