import React, { useRef, useState, useEffect } from "react";
import html2canvas from "html2canvas";
import {
  Download,
  EyeOff,
  Eye,
  BadgeCheck,
  PanelLeft,
  Smartphone,
  LayoutTemplate,
} from "lucide-react";
import { TEMPLATES } from "../config/reviewConfig";

const FONT_OPTIONS = [
  "Inter", "Lora", "Raleway", "Poppins", "Roboto", "Playfair Display", "Montserrat"
];

const ColorInput = ({ label, value, onChange }) => (
  <div className="flex items-center justify-between gap-3">
    <div className="text-xs font-medium text-gray-700">{label}</div>
    <div className="flex items-center gap-2">
      <input
        className="h-8 w-8 rounded border border-gray-200"
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <input
        className="w-24 rounded border border-gray-200 px-2 py-1 text-xs"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  </div>
);

const Toggle = ({ label, checked, onChange, icon }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-sm ${
      checked ? "border-gray-300 bg-gray-50" : "border-gray-200"
    }`}
  >
    <span className="flex items-center gap-2">{icon} {label}</span>
    <span
      className={`inline-flex h-5 w-9 items-center rounded-full transition ${
        checked ? "bg-green-500" : "bg-gray-300"
      }`}
    >
      <span
        className={`h-4 w-4 transform rounded-full bg-white transition ${
          checked ? "translate-x-4" : "translate-x-1"
        }`}
      />
    </span>
  </button>
);

const StarsRow = ({ count = 5, value = 4, color = "#6058CF" }) => (
  <div className="flex items-center gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <svg
        key={i}
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill={i < value ? color : "none"}
        stroke={color}
        strokeWidth="1.5"
      >
        <path d="M12 .587l3.668 7.431 8.21 1.193-5.939 5.79 1.403 8.173L12 18.896l-7.342 3.878 1.403-8.173L.122 9.211l8.21-1.193z" />
      </svg>
    ))}
  </div>
);

const VerifiedBadge = ({ style, fontFamily }) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${style}`}
    style={{ fontFamily }}
  >
    <BadgeCheck className="h-3 w-3" /> Verified
  </span>
);

const PhoneFrame = ({ children }) => (
  <div className="mx-auto w-[300px] rounded-[26px] bg-black p-2 shadow-2xl">
    <div className="rounded-[20px] bg-white p-2">{children}</div>
  </div>
);

const StudioPreview = React.forwardRef(
  ({ review, template, colors, hidePhoto, hideBranding, fontFamily }, ref) => {
    const cfg = template.config;
    return (
      <div
        ref={ref}
        className="flex w-full items-center justify-center py-6"
        style={{
          background: "radial-gradient(circle at 20% 20%, #f5f5f5, #eaeaea)",
          minHeight: "100vh",
        }}
      >
        <PhoneFrame>
          <div
            className={`relative ${cfg.frameBg} ${cfg.framePadding} ${cfg.cardShadow} rounded-2xl`}
            style={{
              "--accent": colors.primary,
              "--secondary": colors.secondary,
              "--stars": colors.stars,
            }}
          >
            {!hidePhoto && review.image && (
              <img
                src={review.image}
                alt={review.product}
                className={`h-52 w-full object-cover ${cfg.photoStyle}`}
              />
            )}

            <div className={`mt-3 ${cfg.textAlign} space-y-2`} style={{ fontFamily }}>
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-800" style={{ fontFamily }}>
                {review.user}
                {cfg.showVerified && review.verified && (
                  <VerifiedBadge style={cfg.badgeStyle} fontFamily={fontFamily} />
                )}
              </div>
              {cfg.showStars && <StarsRow value={review.rating} color={colors.stars} />}
              <p className="text-[13px] leading-5 text-gray-700" style={{ fontFamily }}>
                {review.text}
              </p>
            </div>

            {!hideBranding && (
              <div className="pointer-events-none mt-4 flex items-center justify-between text-[11px] text-gray-500">
                <span>Powered by VibeReviews</span>
                <span style={{ color: colors.primary }}>vibereviews.io</span>
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>
    );
  }
);
StudioPreview.displayName = "StudioPreview";

// ⬇️ Accept passedReview prop and prefer it over query/demo
export default function StudioEditor({ passedReview }) {
  const search =
    typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  const reviewFromQuery = search?.get("id");

  let parsedReview = null;
  try {
    parsedReview = reviewFromQuery ? JSON.parse(decodeURIComponent(reviewFromQuery)) : null;
  } catch (err) {
    console.error("Failed to parse review:", err);
  }

  const DEMO_REVIEW = {
    _id: "demo123",
    user: "Arsha K.",
    rating: 4,
    text: "Just got a Vintage wall art decorative plate from Telinchi...",
    verified: true,
    product: "Vintage Wall Art Decorative Plate",
    image:
      "https://images.unsplash.com/photo-1523419446819-7f3e99504f1a?q=80&w=1200&auto=format&fit=crop",
    createdAt: new Date().toISOString(),
  };

  // ✅ Prefer passedReview > parsedReview > DEMO
  const [review] = useState(passedReview || parsedReview || DEMO_REVIEW);
  const [current, setCurrent] = useState(TEMPLATES[0]);
  const [hidePhoto, setHidePhoto] = useState(false);
  const [hideBranding, setHideBranding] = useState(false);
  const [fontFamily, setFontFamily] = useState("Inter");
  const [colors, setColors] = useState({
    primary: TEMPLATES[0].config.accent,
    secondary: TEMPLATES[0].config.secondary,
    stars: TEMPLATES[0].config.accent,
  });

  useEffect(() => {
    setColors((c) => ({
      primary: c.primary || current.config.accent,
      secondary: c.secondary || current.config.secondary,
      stars: c.stars || current.config.accent,
    }));
  }, [current.id]);

  const exportRef = useRef(null);

  const handleDownload = async () => {
    if (!exportRef.current) return;
    const canvas = await html2canvas(exportRef.current, {
      backgroundColor: null,
      scale: 2,
      useCORS: true,
    });
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = dataUrl;
    const name = `${(review.user || "review").replace(/\s+/g, "_")}_${current.id}.png`;
    link.download = name;
    link.click();
  };

  return (
    <div className="min-h-screen w-full bg-[#fafafa]">
      <div className="sticky top-0 z-30 flex items-center justify-between border-b bg-white/80 px-5 py-3 backdrop-blur">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <LayoutTemplate className="h-4 w-4" /> VibeReviews Studio style editor (Beta)
        </div>
        <button
          onClick={handleDownload}
          className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white hover:bg-black/90"
        >
          <Download className="h-4 w-4" /> Download
        </button>
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-4 py-6">
        <aside className="col-span-3 rounded-2xl border bg-white p-4 overflow-y-auto max-h-[92vh] w-[250px]">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <PanelLeft className="h-4 w-4" /> Customize design
            <span className="ml-1 rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-semibold">
              Beta
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="mb-2 text-[12px] font-semibold text-gray-500">STYLE</div>
              <div className="grid grid-cols-2 gap-3">
                {TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => setCurrent(tpl)}
                    className={`group relative overflow-hidden rounded-xl border ${
                      current.id === tpl.id ? "border-[#6058CF]" : "border-gray-200"
                    }`}
                  >
                    <img src={tpl.thumbnail} alt={tpl.name} className="aspect-[3/4] w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100" />
                    <div className="absolute bottom-1 left-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                      {tpl.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2 space-y-2">
              <Toggle
                label="Hide photo"
                checked={hidePhoto}
                onChange={setHidePhoto}
                icon={<EyeOff className="h-4 w-4 text-gray-500" />}
              />
              <Toggle
                label="Hide branding"
                checked={hideBranding}
                onChange={setHideBranding}
                icon={<Eye className="h-4 w-4 text-gray-500" />}
              />
            </div>

            <div className="mt-3 space-y-3">
              <div className="text-[12px] font-semibold text-gray-500">COLORS</div>
              <ColorInput
                label="Primary color"
                value={colors.primary}
                onChange={(v) => setColors((c) => ({ ...c, primary: v }))}
              />
              <ColorInput
                label="Secondary color"
                value={colors.secondary}
                onChange={(v) => setColors((c) => ({ ...c, secondary: v }))}
              />
              <ColorInput
                label="Stars color"
                value={colors.stars}
                onChange={(v) => setColors((c) => ({ ...c, stars: v }))}
              />
            </div>

            <div className="mt-3 space-y-2">
              <div className="text-[12px] font-semibold text-gray-500">FONT FAMILY</div>
              <select
                className="w-full rounded border border-gray-300 px-2 py-1 text-sm"
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
              >
                {FONT_OPTIONS.map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        <main className="col-span-9 rounded-2xl border bg-white p-6">
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-600">
            <Smartphone className="h-4 w-4" /> Preview
          </div>
          <StudioPreview
            ref={exportRef}
            review={review}
            template={current}
            colors={colors}
            hidePhoto={hidePhoto}
            hideBranding={hideBranding}
            fontFamily={fontFamily}
          />
        </main>
      </div>
    </div>
  );
}
