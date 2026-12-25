import React, { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./Header";
import HomePage from "./HomePage";
import HomePageNew from "./HomePageNew";
import MentalHealthPage from "./MentalHealthPage";
import PsychologyPage from "./PsychologyPage";
import RelationshipsPage from "./RelationshipsPage";
import PersonalGrowthPage from "./PersonalGrowthPage";
import TherapyPage from "./TherapyPage";
import HealthLifestylePage from "./HealthLifestylePage";
import AboutUsPage from "./AboutUsPage";
import LoginPage from "./LoginPage";
import SignupPage from "./SignupPage";
import VideoDetail from "./VideoDetail";
import VideoLessonsPage from "./VideoLessonsPage";
import LifeLessonsPage from "./LifeLessonsPage";
import FAQPage from "./FAQPage";
import PsychotherapyPage from "./PsychotherapyTypes";
import ResourcesSection from "./ResourcesSection";
import CreateBlog from "./CreateBlog";
import ProtectedRoute from "./ProtectedRoute";
import AdminLogin from "./AdminLogin";
import SearchResults from "./SearchResults";
import BlogPage from "./BlogPage";
import BlogDetails from "./BlogDetails";
import RssBlogPage from "./RssBlogPage";
import LandingPage from "./LandingPage";
import PrivacyPolicyPage from "./PrivacyPolicyPage";
import TermsAndConditionsPage from "./TermsAndConditionsPage";
import PartnerPage from "./PartnerPage";

// Jump to the top on every page change. Instant, not smooth: Safari cancels a smooth
// scroll when the new page's layout changes, which left users at the bottom.
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    if (hash) return; // links like /resources#crisis-hotlines scroll to their section instead
    const toTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    toTop();
    // repeat after the new page has laid out (images, fetched content)
    const raf = requestAnimationFrame(toTop);
    const t = setTimeout(toTop, 60);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [pathname, hash]);

  return null;
}

function App() {
  const location = useLocation();

  // ✅ Added "/" and "/landing_page" to hide the Header on the Landing Page
  const hideHeaderOn = ["/landing_page", "/admin_login", "/contactus"];

  const shouldShowHeader = !hideHeaderOn.includes(location.pathname);

  return (
    <>
      <ScrollToTop />
      {shouldShowHeader && <Header />}

      <main>
        <Routes>
          <Route path="/" element={<HomePageNew />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/home-new" element={<HomePageNew />} />

          <Route path="/mental-health" element={<MentalHealthPage />} />
          <Route path="/psychology" element={<PsychologyPage />} />
          <Route path="/relationships" element={<RelationshipsPage />} />
          <Route path="/personal-growth" element={<PersonalGrowthPage />} />
          <Route path="/therapy" element={<TherapyPage />} />
          <Route path="/health-lifestyle" element={<HealthLifestylePage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/videolessons" element={<VideoLessonsPage />} />
          <Route path="/lifelessons" element={<LifeLessonsPage />} />
          <Route path="/blogs" element={<BlogPage />} />
          <Route path="/blogs/:slug" element={<BlogDetails />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/contactus" element={<SignupPage />} />
          <Route path="/video/:id" element={<VideoDetail />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/psychotherapy" element={<PsychotherapyPage />} />
          <Route path="/resources" element={<ResourcesSection />} />
          <Route path="/admin_login" element={<AdminLogin />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/rss_feeds" element={<RssBlogPage />} />
          
          {/* Optional: keeps the specific path working too */}
          <Route path="/landing_page" element={<LandingPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsAndConditionsPage />} />
          <Route path="/partner" element={<PartnerPage />} />

          <Route
            path="/create-blog"
            element={
              <ProtectedRoute>
                <CreateBlog />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </>
  );
}

export default App;