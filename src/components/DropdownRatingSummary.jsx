import React, { useMemo } from "react";

function getRatingSummary(reviews) {
  const total = reviews.length;
  const summary = {
    average: 0,
    breakdown: [0, 0, 0, 0, 0],
  };
  if (total === 0) return summary;

  let totalRating = 0;
  for (const r of reviews) {
    const rating = Math.round(r.rating || 0);
    totalRating += rating;
    if (rating >= 1 && rating <= 5) {
      summary.breakdown[5 - rating]++;
    }
  }

  summary.average = (totalRating / total).toFixed(1);
  return summary;
}

export default function DropdownRatingSummary({ reviews }) {
  const [open, setOpen] = React.useState(false);
  const { average, breakdown } = useMemo(
    () => getRatingSummary(reviews),
    [reviews]
  );
  const total = reviews.length;

  return (
    <div className="relative inline-block text-left">
      {/* TOP: Button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 text-black hover:underline"
      >
        <Stars value={average} />
        <span className="font-medium">{total} Reviews</span>
        <span className="text-lg">{open ? "▲" : "▼"}</span>
      </button>

      {/* DROPDOWN: Rating Summary */}
      {open && (
        <div className="absolute z-50 mt-2 w-64 rounded-md bg-white p-4 shadow-lg border text-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-yellow-500 text-2xl">★</span>
            <span className="text-2xl font-bold">{average}</span>
          </div>
          {breakdown.map((count, i) => {
            const rating = 5 - i;
            const percent = total ? (count / total) * 100 : 0;
            return (
              <div key={rating} className="flex items-center mb-1">
                <span className="w-6">{rating}★</span>
                <div className="ml-2 flex-1 bg-gray-200 h-2 rounded overflow-hidden">
                  <div
                    className="h-full bg-gray-700"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="ml-2 text-xs text-gray-600">({count})</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Stars({ value = 0 }) {
  const n = Math.round(value);
  return (
    <div className="flex text-yellow-500 text-lg">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill={i < n ? "currentColor" : "#E5E7EB"}
          className="w-5 h-5"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.802-2.034a1 1 0 00-1.176 0l-2.802 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}
