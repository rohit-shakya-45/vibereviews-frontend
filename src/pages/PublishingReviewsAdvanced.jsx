// src/pages/PublishingReviewsAdvanced.jsx
import React, { useState } from 'react';

const PublishingReviewsAdvanced = () => {
  const [autoPublish, setAutoPublish] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [sendNotification, setSendNotification] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-10 px-6">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Section 1: Auto-publish settings */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">🔁 Auto-Publish Settings</h2>

          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-700 font-medium">Auto-publish new reviews</p>
            <input
              type="checkbox"
              className="w-5 h-5 accent-green-500"
              checked={autoPublish}
              onChange={() => setAutoPublish(!autoPublish)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            {[
              { label: "Minimum Rating 4+", active: true },
              { label: "Must have photo/video", active: false },
              { label: "Verified purchase only", active: true },
              { label: "Minimum 20-word review", active: true },
            ].map((rule, i) => (
              <div
                key={i}
                className={`px-4 py-2 rounded-lg border text-sm font-medium flex items-center justify-between ${
                  rule.active
                    ? 'bg-green-50 border-green-500 text-green-700'
                    : 'bg-gray-50 border-gray-300 text-gray-500'
                }`}
              >
                {rule.label}
                <span className="text-lg">{rule.active ? '✅' : '❌'}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Notification settings */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">📬 Review Notifications</h2>

          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-700 font-medium">Send review notifications</p>
            <input
              type="checkbox"
              className="w-5 h-5 accent-blue-500"
              checked={sendNotification}
              onChange={() => setSendNotification(!sendNotification)}
            />
          </div>

          <input
            type="email"
            value={notifyEmail}
            onChange={(e) => setNotifyEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Section 3: Integrations */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">🔗 Integration Options</h2>

          <div className="grid grid-cols-2 gap-6">
            {[
              {
                title: "Google Shopping",
                desc: "Display reviews on Google product listings",
              },
              {
                title: "Meta Shops",
                desc: "Sync reviews with Facebook & Instagram Shop",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="border rounded-xl p-4 bg-slate-50 hover:bg-slate-100 transition"
              >
                <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{item.desc}</p>
                <button className="bg-blue-600 text-white px-4 py-1 rounded-md text-sm hover:bg-blue-700">
                  Connect
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default PublishingReviewsAdvanced;
