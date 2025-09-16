import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ReviewForm from "./components/ReviewForm";
import FloatingReviewsWidget from "./components/FloatingReviewsWidget";
import TrustBadge from "./components/TrustBadge";
import TrustBadgeWithModal from "./components/TrustBadgeWithModal";
import StudioPopup from "./components/StudioPopup";
import ReviewLinkQRPanel from "./components/ReviewLinkQRPanel";
import Template from "./components/Template";
import StoreReviews from "./components/StoreReviews";
import AIReviewGenerator from "./components/AIReviewGenerator";
// Pages
import Dashboard from "./pages/Dashboard";
import Reviews from "./pages/Reviews";
import Referrals from "./pages/Referrals";
// import Upsells from "./pages/Upsells";
import Settings from "./pages/Settings";
import Carousel from "./pages/Carousel";
import CardCarousel from "./components/CardCarousel";
import ReviewsCarousel from "./components/ReviewsCarousel";
import ReviewsWidgets from "./pages/ReviewsWidgets";
import ProductReviewsWidget from "./components/ProductReviewsWidget";
import GalleryDemo from "./components/GalleryDemo";
import StudioEditor from "./pages/StudioEditorPage";
import AdminQRTest from "./pages/AdminQRTest";
import ReviewFormTemplates from "./pages/ReviewFormTemplates";
import ReviewFormEditor from "./pages/ReviewFormEditor";
import ImportReviews from "./pages/ImportReviews";
import JudgeUpload from "./pages/JudgeUpload";
import EmailsScheduling from "./pages/EmailsScheduling";
import PublishingReviewsAdvanced from "./pages/PublishingReviewsAdvanced";
import ProductGroupManager from "./pages/ProductGroupManager";
import Integrations from "./pages/Integrations";

function App() {

  // ✅ Yeh function AI ka response handle karega
  const handleAIResponse = (data) => {
    alert("🎉 Generated Review:\n\n" + data.review);
  };

  return (
    <Router>
      <div className="flex">
        {/* Sidebar हमेशा left पर */}
        <Sidebar />

        <div className="flex-1">
          {/* Topbar हमेशा top पर */}
          <Topbar />

          {/* Routes */}
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/referrals" element={<Referrals />} />
            {/* <Route path="/upsells" element={<Upsells />} /> */}
            <Route path="/settings" element={<Settings />} />
            <Route path="/ReviewForm" element={<ReviewForm />} />
            <Route path="/Carousel" element={<Carousel />} />
            <Route path="/CardCarousel" element={<CardCarousel />} />
            <Route path="/ReviewsCarousel" element={<ReviewsCarousel />} />
            <Route path="/ReviewsWidgets" element={<ReviewsWidgets />} />
            <Route path="/ProductReviewsWidget" element={<ProductReviewsWidget />} />
            <Route path="/GalleryDemo" element={<GalleryDemo />} />
            <Route path="/FloatingReviewsWidget" element={<FloatingReviewsWidget />} />
            <Route path="/TrustBadge" element={<TrustBadge />} />
            <Route path="/TrustBadgeWithModal" element={<TrustBadgeWithModal />} />
            <Route path="/StudioEditor" element={<StudioEditor />} />
            <Route path="/StudioPopup" element={<StudioPopup />} />
            <Route path="/ReviewLinkQRPanel" element={<ReviewLinkQRPanel />} />
            <Route path="/AdminQRTest" element={<AdminQRTest />} />
            <Route path="/Template" element={<Template />} />
            <Route path="/ReviewFormTemplates" element={<ReviewFormTemplates />} />
            <Route path="/ReviewFormEditor/:id" element={<ReviewFormEditor />} />
            <Route path="/ImportReviews" element={<ImportReviews />} />
            <Route path="/import/JudgeUpload" element={<JudgeUpload />} />
            <Route path="/EmailsScheduling" element={<EmailsScheduling />} />
            <Route path="/PublishingReviewsAdvanced" element={<PublishingReviewsAdvanced />} />
            <Route path="/ProductGroupManager" element={<ProductGroupManager />} />
            <Route path="/Integrations" element={<Integrations />} />
            <Route path="/StoreReviews" element={<StoreReviews />} />

            {/* ✅ Callback ke sath AI Review Generator */}
            <Route
              path="/AIReviewGenerator"
              element={<AIReviewGenerator onGenerate={handleAIResponse} />}
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
