import { Component, Suspense, lazy, useEffect, type ReactNode } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { QuickLayout } from "@quick/QuickLayout";

const QuickHomePage = lazy(() => import("@quick/pages/HomePage"));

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

function RouteEffects() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = SITE_TITLE;
    document.querySelector('meta[name="description"]')?.setAttribute("content", SITE_DESCRIPTION);

    if (hash) {
      const timer = window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
      }, 50);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [hash]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <RouteErrorBoundary resetKey={location.pathname}>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<QuickRoute><QuickHomePage /></QuickRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </RouteErrorBoundary>
  );
}
