import React, { useEffect, useMemo, useRef, useState } from "react";
import ReviewForm from "./ReviewForm";

function toDate(v) {
  const d = new Date(v || 0);
  return isNaN(d.getTime()) ? new Date(0) : d;
}

function compareBySort(a, b, sort, verifiedFirst = false) {
  if (verifiedFirst && a.verified !== b.verified) {
    return b.verified - a.verified;
  }
  const ar = Number(a.rating || 0);
  const br = Number(b.rating || 0);
  const ad = toDate(a.createdAt);
  const bd = toDate(b.createdAt);
  if (sort === "highest") return br - ar || bd - ad;
  if (sort === "lowest") return ar - br || bd - ad;
  return bd - ad;
}

function useRatingStats(items) {
  return useMemo(() => {
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let sum = 0;
    for (const r of items) {
      const n = Math.max(1, Math.min(5, Math.round(Number(r.rating || 0))));
      counts[n] += 1;
      sum += n;
    }
    const total = items.length;
    const avg = total ? +(sum / total).toFixed(1) : 0;
    return { counts, total, avg };
  }, [items]);
}

function Stars({ value = 5 }) {
  const n = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <div className="flex gap-1 text-yellow-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill={i < n ? "currentColor" : "#E5E7EB"} className="w-5 h-5">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.97 0 1.37 1.24.59 1.81l-2.8 2.03a1 1 0 00-.37 1.12l1.07 3.29c.3.92-.76 1.69-1.54 1.12l-2.8-2.03a1 1 0 00-1.18 0l-2.8 2.03c-.78.57-1.83-.2-1.54-1.12l1.07-3.29a1 1 0 00-.37-1.12L2.98 8.72c-.78-.57-.38-1.81.59-1.81H7.03a1 1 0 00.95-.69l1.07-3.29z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  const dateStr = useMemo(() => new Date(review.createdAt).toLocaleDateString(), [review.createdAt]);

  return (
    <div className="flex flex-col md:flex-row justify-between gap-4 p-4 bg-white border border-gray-200 shadow rounded-lg h-full">
      {/* LEFT: Text section */}
      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <div className="font-semibold flex items-center gap-1">
            {review.user || "Customer"}
            {review.verified && <span className="text-green-600 text-xs">✔ Verified</span>}
          </div>
          <span className="text-gray-500 text-xs">{dateStr}</span>
        </div>
        <Stars value={review.rating} />
        <p className="text-sm text-gray-800 whitespace-pre-line">{review.text}</p>
      </div>

      {/* RIGHT: Image if available */}
      {review.images?.[0] && (
        <div className="w-[170px] h-[200px] shrink-0 overflow-hidden rounded border">
          <img
            src={review.images[0]}
            alt="Review"
            loading="lazy"
            className="w-full h-full object-cover rounded"
          />
        </div>
      )}
    </div>
  );
}

export default function ProductReviewsWidget({
  productId,
  pageSize = 10,
  initialSort = "newest",
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sort, setSort] = useState(initialSort);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [verifiedFirst, setVerifiedFirst] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const stats = useRatingStats(items);
  const controllerRef = useRef(null);

  async function fetchPage() {
    try {
      setLoading(true);
      setError("");
      if (controllerRef.current) controllerRef.current.abort();
      controllerRef.current = new AbortController();

      const params = new URLSearchParams({
        productId,
        limit: "1000",
        sort,
        rating: ratingFilter ? String(ratingFilter) : "",
      });

      const res = await fetch(`http://localhost:5000/api/reviews?${params.toString()}`, {
        signal: controllerRef.current.signal,
      });
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
      const json = await res.json();
      setItems(json);
    } catch (e) {
      if (e.name !== "AbortError") setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPage();
  }, [productId]);

  const computedItems = useMemo(() => {
    const min = Number(ratingFilter || 0);
    const filtered = items.filter((it) => (min ? (it.rating || 0) >= min : true));
    return filtered.sort((a, b) => compareBySort(a, b, sort, verifiedFirst));
  }, [items, sort, ratingFilter, verifiedFirst]);

  useEffect(() => {
    setVisibleCount(pageSize);
  }, [sort, ratingFilter, verifiedFirst, pageSize]);

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Stars value={stats.avg} />
          <span className="font-semibold">{stats.avg || 0}</span>
          <span className="text-gray-600 text-sm">• {stats.total} Reviews</span>
        </div>

        <div className="relative flex items-center gap-2">
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-black px-4 py-2 text-sm text-white shadow-sm rounded-md"
          >
            Write a review
          </button>
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="p-2 rounded-md border hover:bg-gray-100"
          >
            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L15 12.414V17a1 1 0 01-.553.894l-4 2A1 1 0 019 19v-6.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
          </button>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 top-12 w-48 bg-white border rounded-md shadow z-50">
              {["featured", "newest", "highest", "lowest"].map((option) => (
                <div
                  key={option}
                  onClick={() => {
                    setSort(option);
                    setDropdownOpen(false);
                  }}
                  className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                    sort === option ? "font-semibold text-black" : "text-gray-700"
                  }`}
                >
                  {option[0].toUpperCase() + option.slice(1).replace("rated", " Ratings")}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filter dropdowns */}
      {/* <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border px-3 py-2 text-sm rounded-md"
        >
          <option value="newest">Newest</option>
          <option value="highest">Highest rated</option>
          <option value="lowest">Lowest rated</option>
        </select>

        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(Number(e.target.value))}
          className="border px-3 py-2 text-sm rounded-md"
        >
          <option value={0}>All ratings</option>
          <option value={5}>5 ★</option>
          <option value={4}>4 ★ & up</option>
          <option value={3}>3 ★ & up</option>
        </select>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={verifiedFirst}
            onChange={() => setVerifiedFirst((v) => !v)}
          />
          Verified First
        </label>
      </div> */}

      {/* Reviews */}
      {error && <div className="text-red-700 bg-red-100 p-2 rounded mb-4">{error}</div>}
      {loading && <div className="text-gray-600">Loading…</div>}
      {!loading && computedItems.length === 0 && (
        <div className="text-gray-600 text-sm">No reviews yet.</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {computedItems.slice(0, visibleCount).map((r) => (
          <ReviewCard key={r._id} review={r} />
        ))}
      </div>

      {visibleCount < computedItems.length && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setVisibleCount((v) => v + pageSize)}
            className="border px-4 py-2 text-sm rounded-md shadow-sm hover:bg-gray-100"
          >
            Show more reviews
          </button>
        </div>
      )}

      {/* Review Form */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
          <div className="relative w-full max-w-xl bg-white p-6 shadow-2xl rounded-lg">
            <button
              onClick={() => setIsFormOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
            >
              ✕
            </button>
            <ReviewForm
              onSuccess={(savedReview) => {
                setItems((prev) => [savedReview, ...prev]);
                setVisibleCount((prev) => prev + 1);
                setIsFormOpen(false);
                fetchPage();
              }}
              productId={productId}
            />
          </div>
        </div>
      )}
    </section>
  );
}
