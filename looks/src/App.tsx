import { Component, Suspense, lazy, useEffect, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { DesktopShell } from "@/component/DesktopShell";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { QuickLayout } from "@quick/QuickLayout";

const QuickHomePage = lazy(() => import("@quick/pages/HomePage"));
const QuickProjectsPage = lazy(() => import("@quick/pages/ProjectsPage"));
const QuickProjectDetailPage = lazy(() => import("@quick/pages/ProjectDetailPage"));
const QuickExperiencePage = lazy(() => import("@quick/pages/ExperiencePage"));
const QuickContactPage = lazy(() => import("@quick/pages/ContactPage"));
const QuickPullRequestsPage = lazy(() => import("@quick/pages/PullRequestsPage"));

const ClassicHomePage = lazy(() => import("@/pages/HomePage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ClassicProjectsPage = lazy(() => import("@/pages/ProjectsPage"));
const ClassicProjectDetailPage = lazy(() => import("@/pages/ProjectDetailPage"));
const SettingPage = lazy(() => import("@/pages/SettingPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

class RouteErrorBoundary extends Component<
  { children: ReactNode; resetKey: string },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: { children: ReactNode; resetKey: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch(error: unknown) {
    console.error("Route error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white px-6 text-center text-zinc-900">
          <h1 className="text-xl font-semibold">Something went wrong</h1>
          <a href="/" className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white">
            Back to home
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

function QuickRoute({ children }: { children: ReactNode }) {
  return (
    <QuickLayout>
      <Suspense fallback={null}>{children}</Suspense>
    </QuickLayout>
  );
}

function ClassicRoute({ children }: { children: ReactNode }) {
  return (
    <DesktopShell>
      <Suspense fallback={null}>{children}</Suspense>
    </DesktopShell>
  );
}

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname === "/about") {
      document.title = "About — Tanush Patel";
      document.querySelector('meta[name="description"]')?.setAttribute(
        "content",
        "A little about Tanush Patel, designer and developer.",
      );
    } else {
      document.title = SITE_TITLE;
      document.querySelector('meta[name="description"]')?.setAttribute("content", SITE_DESCRIPTION);
    }

    if (hash) {
      const timer = window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
      }, 50);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <RouteErrorBoundary resetKey={location.pathname}>
      <RouteEffects />
      <Routes>
        {/* Quick experience */}
        <Route path="/" element={<QuickRoute><QuickHomePage /></QuickRoute>} />
        <Route path="/projects" element={<QuickRoute><QuickProjectsPage /></QuickRoute>} />
        <Route path="/project/:slug" element={<QuickRoute><QuickProjectDetailPage /></QuickRoute>} />
        <Route path="/experience" element={<QuickRoute><QuickExperiencePage /></QuickRoute>} />
        <Route path="/contact" element={<QuickRoute><QuickContactPage /></QuickRoute>} />
        <Route path="/pull-requests" element={<QuickRoute><QuickPullRequestsPage /></QuickRoute>} />

        {/* Classic portfolio shell */}
        <Route path="/classic" element={<ClassicRoute><ClassicHomePage /></ClassicRoute>} />
        <Route path="/about" element={<ClassicRoute><AboutPage /></ClassicRoute>} />
        <Route path="/classic/projects" element={<ClassicRoute><ClassicProjectsPage /></ClassicRoute>} />
        <Route path="/classic/project/:slug" element={<ClassicRoute><ClassicProjectDetailPage /></ClassicRoute>} />
        <Route path="/setting" element={<ClassicRoute><SettingPage /></ClassicRoute>} />

        {/* 404 */}
        <Route path="/404" element={<QuickRoute><NotFoundPage /></QuickRoute>} />
        <Route path="*" element={<QuickRoute><NotFoundPage /></QuickRoute>} />
      </Routes>
    </RouteErrorBoundary>
  );
}
