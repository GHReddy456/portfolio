import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";

const HomePage = lazy(() =>
  import("@/pages/HomePage").then((m) => ({ default: m.HomePage }))
);
const HardwarePage = lazy(() =>
  import("@/pages/HardwarePage").then((m) => ({ default: m.HardwarePage }))
);
const SoftwarePage = lazy(() =>
  import("@/pages/SoftwarePage").then((m) => ({ default: m.SoftwarePage }))
);
const ResearchPage = lazy(() =>
  import("@/pages/ResearchPage").then((m) => ({ default: m.ResearchPage }))
);
const AchievementsPage = lazy(() =>
  import("@/pages/AchievementsPage").then((m) => ({ default: m.AchievementsPage }))
);
const AboutPage = lazy(() =>
  import("@/pages/AboutPage").then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import("@/pages/ContactPage").then((m) => ({ default: m.ContactPage }))
);
const ProjectDetailPage = lazy(() =>
  import("@/pages/ProjectDetailPage").then((m) => ({ default: m.ProjectDetailPage }))
);
const PrivacyPage = lazy(() =>
  import("@/pages/LegalPages").then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import("@/pages/LegalPages").then((m) => ({ default: m.TermsPage }))
);
const NotFoundPage = lazy(() =>
  import("@/pages/LegalPages").then((m) => ({ default: m.NotFoundPage }))
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function RouteSkeletonFallback() {
  return (
    <div
      aria-label="Loading view"
      className="mx-auto flex min-h-dvh max-w-6xl flex-col gap-6 px-4 pt-32 sm:px-6"
    >
      <div className="h-10 w-48 animate-pulse rounded-xl bg-[#181818]" />
      <div className="h-64 w-full animate-pulse rounded-2xl border border-[#272727] bg-[#181818]" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="h-52 animate-pulse rounded-2xl border border-[#272727] bg-[#181818]" />
        <div className="h-52 animate-pulse rounded-2xl border border-[#272727] bg-[#181818]" />
        <div className="h-52 animate-pulse rounded-2xl border border-[#272727] bg-[#181818]" />
      </div>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-dvh flex-col bg-[#000000] text-white">
          <Navigation />
          <main className="flex-1">
            <Suspense fallback={<RouteSkeletonFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/hardware" element={<HardwarePage />} />
                <Route path="/software" element={<SoftwarePage />} />
                <Route path="/research" element={<ResearchPage />} />
                <Route path="/achievements" element={<AchievementsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
