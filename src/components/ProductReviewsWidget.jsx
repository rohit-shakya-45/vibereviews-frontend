import React, { useEffect, useMemo, useRef, useState } from "react";
import ReviewForm from "./ReviewForm";

/* ------------ Hook: read natural width/height once image loads ------------ */
function useImageLayout() {
  const [meta, setMeta] = useState({ w: 0, h: 0, loaded: false });
  const onLoad = (e) => {
    const img = e.currentTarget;
    const w = img.naturalWidth || 0;
    const h = img.naturalHeight || 0;
    setMeta({ w, h, loaded: true });
  };
  const isPortrait = meta.h > meta.w;
  const isLandscape = meta.w > meta.h;
  const isSquare = meta.w === meta.h && meta.w !== 0;
  const isSmall = Math.max(meta.w, meta.h) < 600;

  return { meta, onLoad, isPortrait, isLandscape, isSquare, isSmall };
}

/* ------------ Utility for sorting ------------ */
function toDate(v) {
  const d = new Date(v || 0);
  return isNaN(d.getTime()) ? new Date(0) : d;
}

function compareBySort(a, b, sort, verifiedFirst = false) {
  if (verifiedFirst && a.verified !== b.verified) {
    return b.verified - a.verified; // true before false
  }
  const ar = Number(a.rating || 0);
  const br = Number(b.rating || 0);
  const ad = toDate(a.createdAt);
  const bd = toDate(b.createdAt);

  if (sort === "highest") {
    if (br !== ar) return br - ar;
    return bd - ad;
  }
  if (sort === "lowest") {
    if (ar !== br) return ar - br;
    return bd - ad;
  }
  // newest
  return bd - ad;
}

/* ------------ Stats for rating summary ------------ */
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

export default function ProductReviewsWidget({
  productId,
  productTitle,
  productThumbUrl,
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
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const controllerRef = useRef(null);

  // ✅ Fetching reviews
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

      const res = await fetch(
        `http://localhost:5000/api/reviews?${params.toString()}`,
        { signal: controllerRef.current.signal }
      );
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  // ✅ Derived and sorted list
  const computedItems = useMemo(() => {
    const min = Number(ratingFilter || 0);
    const filtered = items.filter((it) => (min ? (it.rating || 0) >= min : true));
    return filtered.sort((a, b) => compareBySort(a, b, sort, verifiedFirst));
  }, [items, sort, ratingFilter, verifiedFirst]);

  useEffect(() => {
    setVisibleCount(pageSize); // reset pagination on sort/filter change
  }, [sort, ratingFilter, verifiedFirst, pageSize]);

  const stats = useRatingStats(items);

  return (
    <section className="w-full max-w-[1400px] mx-auto px-4 relative">
      {/* ---------- Compact Top Bar (Ratings chip • Write button • Filters icon) ---------- */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          onClick={() => setIsSummaryOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm hover:bg-gray-50"
          aria-label="Open rating breakdown"
          title="Open rating breakdown"
        >
          <Stars value={stats.avg} />
          <span className="font-semibold">{stats.avg || 0}</span>
          <span className="text-gray-600">• {stats.total} Reviews</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-black px-4 py-2 text-sm text-white shadow-sm rounded-md"
          >
            Write a review
          </button>

          <button
            onClick={() => setIsFiltersOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md border px-3 py-2 hover:bg-gray-50"
            aria-label="Open filters"
            title="Filters & sorting"
          >
            {/* sliders icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h10M3 18h10M14 6a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM14 18a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM21 6h0M21 18h0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ---------- Filters Panel (opens from icon) ---------- */}
      {isFiltersOpen && (
        <div className="absolute right-4 z-30 mt-1 w-[280px] rounded-lg border bg-white shadow-xl">
          <div className="p-3 border-b font-semibold">Sort & Filters</div>
          <div className="p-3 space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Sort by</label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full border bg-white px-3 py-2 text-sm rounded-md"
              >
                <option value="newest">Newest</option>
                <option value="highest">Highest rated</option>
                <option value="lowest">Lowest rated</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Rating</label>
              <select
                value={ratingFilter}
                onChange={(e) => setRatingFilter(Number(e.target.value))}
                className="w-full border bg-white px-3 py-2 text-sm rounded-md"
              >
                <option value={0}>All ratings</option>
                <option value={5}>5 ★</option>
                <option value={4}>4 ★ & up</option>
                <option value={3}>3 ★ & up</option>
              </select>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={verifiedFirst}
                onChange={() => setVerifiedFirst((v) => !v)}
              />
              Verified First
            </label>

            <div className="pt-1">
              <button
                onClick={() => setIsFiltersOpen(false)}
                className="w-full border rounded-md px-3 py-2 text-sm hover:bg-gray-50"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="my-4 bg-red-50 p-3 text-sm text-red-700">{error}</div>
      )}

      <MasonryColumns>
        {computedItems.slice(0, visibleCount).map((rev) => (
          <ReviewCard
            key={rev._id}
            review={rev}
            productTitle={rev.product || productTitle}
            productThumbUrl={rev.images?.[0] || productThumbUrl}
          />
        ))}
        {loading &&
          Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={`sk_${i}`} />)}
      </MasonryColumns>

      <div className="mt-6 flex items-center justify-center">
        {visibleCount < computedItems.length && (
          <button
            onClick={() => setVisibleCount((prev) => prev + pageSize)}
            className="border px-4 py-2 text-sm shadow-sm hover:bg-gray-50 rounded-md"
          >
            Show more reviews
          </button>
        )}
      </div>

      {/* ---------- Review Form Modal ---------- */}
      {isFormOpen && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/50 p-4">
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
              productTitle={productTitle}
            />
          </div>
        </div>
      )}

      {/* ---------- Rating Breakdown Popup (opens from ratings chip) ---------- */}
      {isSummaryOpen && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/50 p-4">
          <div className="relative w-full max-w-lg bg-white p-6 shadow-2xl rounded-lg">
            <button
              onClick={() => setIsSummaryOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-4">
              <Stars value={stats.avg} size="lg" />
              <div>
                <div className="text-3xl font-bold">{stats.avg || 0}</div>
                <div className="text-sm text-gray-600">{stats.total} Reviews</div>
              </div>
            </div>

            <div className="space-y-2">
              {[5,4,3,2,1].map((star) => {
                const count = stats.counts[star] || 0;
                const pct = stats.total ? Math.round((count / stats.total) * 100) : 0;
                return (
                  <button
                    key={star}
                    className="w-full text-left"
                    onClick={() => {
                      setRatingFilter(star);
                      setIsSummaryOpen(false);
                      // also open filters so it feels connected
                      setIsFiltersOpen(true);
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-16 text-sm font-medium">{star} ★</span>
                      <div className="flex-1 h-3 rounded bg-gray-200 overflow-hidden">
                        <div
                          className="h-full bg-yellow-400"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-10 text-right text-sm text-gray-600">{count}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------------------- UI Pieces ---------------------- */

function MasonryColumns({ children }) {
  return (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
      {React.Children.map(children, (child, i) => (
        <div key={i} className="mb-4 inline-block w-full align-top break-inside-avoid">
          {child}
        </div>
      ))}
    </div>
  );
}
// ✅ Polished ReviewCard (no border-radius as per your request)
function ReviewCard({ review, productTitle, productThumbUrl }) {
  const created = useMemo(
    () => new Date(review.createdAt || Date.now()),
    [review.createdAt]
  );
  const dateStr = created.toLocaleDateString();

  return (
    <article className="bg-white border border-gray-200 overflow-hidden shadow-md">
      <ReviewMedia src={review.images?.[0]} />

      <div className="p-4 space-y-2">
        {/* Top row: Name + Verified + Date */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 font-semibold">
            {review.user || "Customer"}
            {review.verified && (
              <span className="text-green-600 text-xs font-medium ml-1">✔ Verified</span>
            )}
          </div>
          <span className="text-gray-500 text-xs">{dateStr}</span>
        </div>

        {/* Stars */}
        <Stars value={review.rating} />

        {/* Review text */}
        <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
          {review.text}
        </p>

        {/* Product Info (image + title) */}
        {productTitle && (
          <div className="pt-3 border-t mt-2 flex items-center gap-2">
            {productThumbUrl && (
              <img
                src={productThumbUrl}
                alt="Product"
                className="w-10 h-10 object-cover"
              />
            )}
            <span className="text-sm text-gray-600 font-medium truncate">
              {productTitle}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}


function ReviewMedia({ src }) {
  const { meta, onLoad, isPortrait, isLandscape, isSquare, isSmall } = useImageLayout();
  if (!src) return null;

  let wrapperClass = "w-full overflow-hidden";
  let imgClass = "w-full h-full object-cover transition-opacity duration-300 ease-out";

  if (!meta.loaded) {
    wrapperClass += " bg-gray-100 aspect-[1/1]";
  } else if (isSmall) {
    wrapperClass += " flex items-center justify-center bg-gray-50";
    imgClass = "max-w-full max-h-[360px] object-contain";
  } else if (isPortrait) {
    wrapperClass += " max-h-[520px]";
    imgClass += " aspect-auto";
  } else if (isSquare) {
    wrapperClass += " max-h-[420px]";
  } else if (isLandscape) {
    wrapperClass += " max-h-[300px]";
  }

  return (
    <div className={wrapperClass}>
      <img src={src} alt="Review" className={imgClass} loading="lazy" onLoad={onLoad} />
    </div>
  );
}

function Stars({ value = 5, size = "md", muted = false }) {
  const n = Math.max(0, Math.min(5, Math.round(value)));
  const cls = size === "lg" ? "h-6 w-6" : "h-5 w-5";
  const base = `inline-flex items-center gap-1 ${muted ? "text-gray-300" : "text-yellow-500"}`;
  return (
    <div className={base} aria-label={`${n} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={cls}
        >
          <path
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.802-2.034a1 1 0 00-1.176 0l-2.802 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z"
            fill={i < n ? "currentColor" : "#E5E7EB"}
          />
        </svg>
      ))}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="mb-4 inline-block w-full align-top break-inside-avoid animate-pulse">
      <div className="h-64 w-full bg-gray-200" />
      <div className="space-y-3 p-4 border bg-white shadow-sm rounded-md">
        <div className="h-4 w-2/3 bg-gray-200" />
        <div className="h-4 w-1/3 bg-gray-200" />
        <div className="h-20 w-full bg-gray-200" />
        <div className="h-9 w-full bg-gray-200" />
      </div>
    </div>
  );
}
