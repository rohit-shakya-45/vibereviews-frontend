// src/pages/EmailsScheduling.jsx
import React from "react";
import { PencilLine } from "lucide-react";

const emailSections = [
  "Review request",
  "Review request reminder",
  "Photo reminder",
  "Thank you email - Product reviews",
  "Thank you email - Store reviews",
  "Discount reminder for photo review",
  "Reply to review",
];

const EmailsScheduling = () => {
  return (
    <div className="min-h-screen bg-[#f4f6f8] px-6 py-10 font-inter">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-semibold text-gray-900">Email Automation & Scheduling</h1>
          <p className="text-gray-600 text-sm mt-1">Manage your customer engagement flow</p>
        </div>

        {/* Review Timing */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-medium text-gray-900 mb-4">Review Request Timing</h2>
          <div className="flex flex-wrap gap-4 items-center">
            <select className="bg-gray-100 text-sm px-4 py-2 rounded-lg focus:outline-none">
              <option>14 days</option>
              <option>21 days</option>
              <option>30 days</option>
            </select>
            <span className="text-sm">after</span>
            <select className="bg-gray-100 text-sm px-4 py-2 rounded-lg focus:outline-none">
              <option>Fulfillment</option>
              <option>Delivery</option>
            </select>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <input type="checkbox" className="w-4 h-4" id="diffTiming" />
            <label htmlFor="diffTiming" className="text-sm text-gray-700">
              Set different timing for domestic & international orders
            </label>
          </div>
        </div>

        {/* Automated Emails */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-medium text-gray-900 mb-4">Automated Emails</h2>
          <div className="divide-y">
            {emailSections.map((email, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center py-4 group hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center">
                    <PencilLine size={16} className="text-gray-500" />
                  </div>
                  <span className="text-sm text-gray-900 font-medium">{email}</span>
                </div>
                <button className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-gray-900 text-white hover:bg-gray-700 transition-all">
                  <PencilLine size={14} /> Edit Config
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Manual Requests */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-medium text-gray-900 mb-2">Manual Review Requests</h2>
          <p className="text-sm text-gray-600 mb-4">Send one-time emails for past orders</p>
          <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 text-sm">
            Send Manual Request
          </button>
        </div>

        {/* Reminder Settings */}
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-medium text-gray-900 mb-2">Reminder Frequency</h2>
          <select className="bg-gray-100 text-sm px-4 py-2 rounded-lg focus:outline-none">
            <option>Send 2 reminders (Recommended)</option>
            <option>Send 1 reminder</option>
            <option>No reminders</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default EmailsScheduling;