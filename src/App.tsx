
// src/App.tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, Suspense } from 'react';
import NotFound from './pages/NotFound';
import { useNavigation } from '@/hooks/useNavigation';
import { routeConfig, legacyRedirects } from '@/config/routerConfig';
import { CookieConsent } from "@/components/CookieConsent";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { analyticsService } from '@/services/analyticsService';

const queryClient = new QueryClient();

// Improved loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#EA3E3A] mx-auto mb-4"></div>
      <p className="text-gray-600 font-manrope">Loading...</p>
    </div>
  </div>
);

// Create a new component to house the routing logic and hooks that depend on BrowserRouter
const AppContent = () => {
  const location = useLocation();
  const { navigate } = useNavigation();

  // Add debugging for route changes
  useEffect(() => {
    // Track page view with Google Analytics
    const route = routeConfig.find(r => r.path === location.pathname);
    analyticsService.trackPageView(location.pathname, route?.title);

    // Scroll to an anchor. Pages load lazily, so on a direct visit (a shared /services#id link)
    // the target may not exist yet: retry briefly until it renders.
    if (location.hash) {
      const hash = decodeURIComponent(location.hash.substring(1));
      let tries = 0;
      let timer: ReturnType<typeof setTimeout>;
      const attempt = () => {
        const element = document.getElementById(hash);
        if (element) {
          const offset = 80; // Account for fixed navigation
          const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        } else if (tries++ < 20) {
          timer = setTimeout(attempt, 100);
        }
      };
      timer = setTimeout(attempt, 100);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  // Preload routes on app start
  useEffect(() => {
    const preloadRoutes = async () => {
      const routesToPreload = routeConfig.filter(route => route.preload);
      for (const route of routesToPreload) {
        try {
          await route.component;
        } catch (error) {
          // Silently handle preload failures
        }
      }
    };

    preloadRoutes();
  }, []);

  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
        {routeConfig.map((route) => {
            const Component = route.component;
            return (
              <Route 
                key={route.path} 
                path={route.path} 
                element={
                  <ErrorBoundary>
                    <Component />
                  </ErrorBoundary>
                } 
              />
            );
          })}
          {Object.entries(legacyRedirects).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
        <Sonner />
        <CookieConsent />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
