import React, { useMemo, useState } from "react";
import {
  FaStar,
  FaRegStar,
  FaSearch,
  FaSortAmountDown,
  FaFilter,
  FaCheckCircle,
} from "react-icons/fa";

// ---------- dummy data (replace with API later) ----------
const demoStoreReviews = [
  {
    id: "r1",
    name: "Aarav Gupta",
    rating: 5,
    title: "Super smooth experience!",
    body:
      "Fast delivery, polite support, and checkout was easy. Will buy again.",
    createdAt: "2025-09-06T12:10:00Z",
    photos: [],
  },
  {
    id: "r2",
    name: "Neha Sharma",
    rating: 4,
    title: "Good packaging",
    body:
      "Products well-packed. One minor delay but support resolved quickly.",
    createdAt: "2025-09-04T09:25:00Z",
    photos: [],
  },
  {
    id: "r3",
    name: "Rahul Verma",
    rating: 3,
    title: "Decent",
    body:
      "Site is nice, but courier was slow in my area.",
    createdAt: "2025-08-29T18:55:00Z",
    photos: [],
  },
];

// ---------- helpers ----------
const starRow = (n, size = 16) => {
  const full = Array.from({ length: n }).map((_, i) => (
    <FaStar key={`f${i}`} size={size} className="text-yellow-400" />
  ));
  const empty = Array.from({ length: 5 - n }).map((_, i) => (
    <FaRegStar key={`e${i}`} size={size} className="text-gray-300" />
  ));
  return (
    <div className="flex items-center gap-0.5" aria-label={`${n} out of 5`}>
      {full}
      {empty}
    </div>
  );
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

// ---------- components ----------
function EmptyState({ title = "No reviews yet" }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-12 text-center">
      {/* simple UFO-style empty state */}
      <div className="mx-auto mb-6 h-24 w-24 rounded-2xl bg-pink-50 flex items-center justify-center">
        <span className="text-3xl">🛸</span>
      </div>
      <h3 className="text-2xl font-semibold">{title}</h3>
      <p className="text-gray-500 mt-2">
        Once customers review your store experience, they’ll appear here.
      </p>
    </div>
  );
}

function RatingBreakdown({ reviews }) {
  const counts = useMemo(() => {
    const c = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => (c[r.rating] += 1));
    return c;
  }, [reviews]);

  const total = reviews.length || 1;
  const avg =
    reviews.reduce((s, r) => s + r.rating, 0) / (reviews.length || 1);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex items-center gap-3">
        <div className="text-3xl">{starRow(Math.round(avg), 20)}</div>
        <div>
          <div className="text-2xl font-semibold">
            {avg.toFixed(1)} <span className="text-gray-400">/ 5</span>
          </div>
          <div className="text-sm text-gray-500">{reviews.length} reviews</div>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {[5, 4, 3, 2, 1].map((s) => {
          const pct = Math.round((counts[s] / total) * 100);
          return (
            <div key={s} className="flex items-center gap-3">
              <span className="w-8 text-sm text-gray-600">{s}★</span>
              <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full bg-emerald-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-10 text-xs text-gray-500 text-right">
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ReviewCard({ r }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
            <span className="text-sm">👤</span>
          </div>
          <div>
            <div className="font-medium">{r.name}</div>
            <div className="text-xs text-gray-500">{formatDate(r.createdAt)}</div>
          </div>
        </div>
        {starRow(r.rating)}
      </div>

      <div className="mt-3">
        <div className="font-semibold">{r.title}</div>
        <p className="text-gray-600 mt-1">{r.body}</p>
        {r.photos?.length > 0 && (
          <div className="mt-3 flex gap-2">
            {r.photos.map((src, i) => (
              <img
                key={i}
                alt=""
                src={src}
                className="h-16 w-16 rounded-md object-cover border"
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
        <span className="inline-flex items-center gap-1">
          <FaCheckCircle className="text-emerald-500" /> Verified purchase
        </span>
        <button className="hover:text-gray-700">Report</button>
      </div>
    </div>
  );
}

// ---------- main ----------
export default function StoreReviewsPage() {
  const [activeTab, setActiveTab] = useState("store"); // 'store' | 'product'
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("newest"); // newest | highest | lowest
  const [minStars, setMinStars] = useState(0);

  // simulate both tabs
  const storeReviews = demoStoreReviews; // replace with API results
  const productReviews = []; // empty to show empty-state example

  const list = activeTab === "store" ? storeReviews : productReviews;

  const filtered = useMemo(() => {
    let arr = list.filter(
      (r) =>
        r.rating >= minStars &&
        (r.title.toLowerCase().includes(q.toLowerCase()) ||
          r.body.toLowerCase().includes(q.toLowerCase()))
    );
    if (sort === "newest") {
      arr = arr.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (sort === "highest") {
      arr = arr.sort((a, b) => b.rating - a.rating);
    } else if (sort === "lowest") {
      arr = arr.sort((a, b) => a.rating - b.rating);
    }
    return arr;
  }, [list, q, sort, minStars]);

  return (
    <div className="min-h-screen bg-[#f5f7fa] px-6 py-6">
      {/* header tabs like screenshot */}
      <div className="mb-6 flex items-center gap-3 text-sm">
        <button
          onClick={() => setActiveTab("product")}
          className={`px-4 py-2 rounded-full border ${
            activeTab === "product"
              ? "bg-white shadow-sm text-gray-900"
              : "text-gray-600 hover:bg-white"
          }`}
        >
          Product reviews
        </button>
        <button
          onClick={() => setActiveTab("store")}
          className={`px-4 py-2 rounded-full border ${
            activeTab === "store"
              ? "bg-white shadow-sm text-gray-900"
              : "text-gray-600 hover:bg-white"
          }`}
        >
          Store reviews
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* left rail */}
        <aside className="col-span-12 md:col-span-4 lg:col-span-3">
          <div className="bg-white rounded-3xl shadow-sm p-4">
            <label className="flex items-center gap-2 px-3 py-2 rounded-xl border bg-gray-50">
              <FaSearch className="text-gray-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search"
                className="w-full bg-transparent outline-none text-sm"
              />
            </label>

            <div className="mt-4">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Filters
              </div>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm">
                  <FaFilter /> Minimum rating
                </span>
                <select
                  value={minStars}
                  onChange={(e) => setMinStars(Number(e.target.value))}
                  className="text-sm border rounded-md px-2 py-1"
                >
                  <option value={0}>All</option>
                  <option value={5}>5 stars</option>
                  <option value={4}>4 stars+</option>
                  <option value={3}>3 stars+</option>
                  <option value={2}>2 stars+</option>
                  <option value={1}>1 star+</option>
                </select>
              </div>

              <div className="mt-4">
                <span className="inline-flex items-center gap-2 text-sm">
                  <FaSortAmountDown /> Sort by
                </span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="mt-2 w-full text-sm border rounded-md px-2 py-2"
                >
                  <option value="newest">Newest</option>
                  <option value="highest">Highest rating</option>
                  <option value="lowest">Lowest rating</option>
                </select>
              </div>
            </div>
          </div>

          {/* rating breakdown (store only) */}
          {activeTab === "store" && (
            <div className="mt-6">
              <RatingBreakdown reviews={storeReviews} />
            </div>
          )}
        </aside>

        {/* main panel */}
        <main className="col-span-12 md:col-span-8 lg:col-span-9">
          <div className="bg-white rounded-3xl shadow-sm p-6">
            {filtered.length === 0 ? (
              <EmptyState
                title={
                  activeTab === "store"
                    ? "No store reviews yet"
                    : "No product reviews yet"
                }
              />
            ) : (
              <div className="space-y-4">
                {filtered.map((r) => (
                  <ReviewCard key={r.id} r={r} />
                ))}

                {/* pagination stub */}
                <div className="flex justify-between items-center pt-4 border-t">
                  <div className="text-sm text-gray-500">
                    Showing {filtered.length} of {list.length}
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 rounded-md border bg-white text-sm">
                      Previous
                    </button>
                    <button className="px-3 py-1.5 rounded-md border bg-white text-sm">
                      Next
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
