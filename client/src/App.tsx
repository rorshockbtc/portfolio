import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { GA4Tracker } from "@/lib/ga4";
import Layout from "@/components/layout";
import Portfolio from "@/pages/portfolio";
import { lazy, Suspense } from "react";
import NotFound from "@/pages/not-found";
import { NON_DEFAULT_LENSES } from "@/data/role-lenses";

// Secondary routes load on demand so the homepage ships less JavaScript.
const CaseStudyPage = lazy(() => import("@/pages/case-study"));
const EssayDesignIsRisk = lazy(() => import("@/pages/essay-design-is-risk"));

function Router() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#EAE0D0]" />}>
    <Switch>
      {/* Standalone essay — no nav/footer wrapper */}
      <Route path="/essays/design-is-risk" component={EssayDesignIsRisk} />
      {/* Main layout-wrapped routes */}
      <Route>
        <Layout>
          <Switch>
            <Route path="/">{() => <Portfolio />}</Route>
            {/* Role lenses: same portfolio, framed for a specific hiring manager */}
            {NON_DEFAULT_LENSES.map((lens) => (
              <Route key={lens.slug} path={lens.path}>
                {() => <Portfolio lensSlug={lens.slug} />}
              </Route>
            ))}
            <Route path="/case-studies/:slug" component={CaseStudyPage} />
            <Route path="/studio">{() => { window.location.replace("https://colonhyphenbracket.pink/studio"); return null; }}</Route>
            <Route path="/contact">{() => { window.location.replace("https://colonhyphenbracket.pink/contact"); return null; }}</Route>
            <Route component={NotFound} />
          </Switch>
        </Layout>
      </Route>
    </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Analytics />
        <GA4Tracker />
        <MotionConfig reducedMotion="user">
          <Toaster />
          <Router />
        </MotionConfig>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
