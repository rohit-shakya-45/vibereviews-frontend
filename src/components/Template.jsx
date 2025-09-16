import { useState } from "react";
import { Infinity, ChevronLeft, Settings, Download, LayoutDashboard, ListChecks, MoreHorizontal, Edit3, Zap, MessageSquare } from "lucide-react";

export default function LooxReviewFormPage() {
  const [loading, setLoading] = useState(false);

  const handleEdit = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 700);
  };

  const handleUpgrade = () => {
    alert("Upgrade flow goes here ✨");
  };

  return (
    <div className="min-h-screen w-full bg-[#f5f6f8]">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
          
          </div>
        
        </div>

        <button className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ChevronLeft className="h-4 w-4" /> Back Home
        </button>

        <SectionHeading title="Review form" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr] mt-6">
          <div className="text-sm font-medium text-muted-foreground pt-2">Form customization</div>
          <div className="rounded-xl bg-white p-6 shadow border border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-semibold">Edit review form</h3>
                <p className="text-sm text-gray-500 mt-1">Customize the form your customers use to leave a review</p>
              </div>
           <button
  onClick={() => window.location.href = "/ReviewFormTemplates"}
  className="bg-gray-100 text-sm px-4 py-2 rounded-xl font-medium"
>
  Edit
</button>

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr] mt-6">
          <div className="text-sm font-medium text-muted-foreground pt-2">Custom questions</div>
          <div className="rounded-xl bg-white p-6 shadow border border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-semibold">Manage custom questions <span className="ml-2 inline-block text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">Upgrade</span></h3>
                <p className="text-sm text-gray-500 mt-1 max-w-2xl">
                  Ask custom questions to collect reviews that highlight your product strengths, address customer concerns, and provide valuable insights
                </p>
              </div>
              <button onClick={handleUpgrade} className="bg-[#0b5cab] text-white text-sm px-4 py-2 rounded-xl font-medium hover:bg-[#094a89]">
                Upgrade
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        className="fixed bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-700 shadow-lg transition hover:scale-[1.03] focus:outline-none"
        aria-label="Help"
      >
        <MessageSquare className="h-6 w-6 text-white" />
      </button>
    </div>
  );
}

function SectionHeading({ title }) {
  return <div className="mt-10 mb-4 text-xl font-semibold">{title}</div>;
}

function TopTab({ icon: Icon, label, dropdown }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-sm font-medium text-gray-800 shadow border border-gray-200 cursor-pointer">
      <Icon className="h-4 w-4" /> {label} {dropdown && <span>▾</span>}
    </div>
  );
}