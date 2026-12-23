
import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";

declare global {
  interface Window {
    _hsp: any[];
  }
}

const CLARITY_PROJECT_ID = 'vjammzrjqv';
const PRODUCTION_HOSTS = ['lmn3.digital', 'www.lmn3.digital'];

const loadClarity = () => {
  if (typeof window === 'undefined' || (window as unknown as { clarity?: unknown }).clarity) return;
  if (!PRODUCTION_HOSTS.includes(window.location.hostname)) return;
  (function (c: Window & Record<string, unknown>, l: Document, a: string, r: string, i: string) {
    c[a] = (c[a] as (...args: unknown[]) => void) || function (...args: unknown[]) { ((c[a] as { q?: unknown[] }).q = (c[a] as { q?: unknown[] }).q || []).push(args); };
    const t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.src = 'https://www.clarity.ms/tag/' + i;
    const y = l.getElementsByTagName(r)[0];
    y.parentNode?.insertBefore(t, y);
  })(window as unknown as Window & Record<string, unknown>, document, 'clarity', 'script', CLARITY_PROJECT_ID);
};

const grantConsent = () => {
  if (window.gtag) {
    window.gtag('consent', 'update', {
      'analytics_storage': 'granted',
      'ad_storage': 'granted',
      'ad_user_data': 'granted',
      'ad_personalization': 'granted'
    });
  }
  // Clarity is already loaded on mount (cookieless). Signal consent so it sets cookies.
  const clarity = (window as unknown as { clarity?: (...args: unknown[]) => void }).clarity;
  if (typeof clarity === 'function') clarity('consent');
  // Enable HubSpot tracking
  if (window._hsp) {
    window._hsp.push(['setPrivacyConsent', {
      necessary: true,
      marketing: true,
      preferences: true,
      statistics: true
    }]);
  }
};

const denyConsent = () => {
  if (window.gtag) {
    window.gtag('consent', 'update', {
      'analytics_storage': 'denied',
      'ad_storage': 'denied',
      'ad_user_data': 'denied',
      'ad_personalization': 'denied'
    });
  }
  if (window._hsp) {
    window._hsp.push(['setPrivacyConsent', {
      necessary: true,
      marketing: false,
      preferences: false,
      statistics: false
    }]);
  }
};

export const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Initialize HubSpot _hsp queue
    window._hsp = window._hsp || [];

    // Load Clarity immediately in cookieless mode (sessions/heatmaps without cookies).
    // Consent, when granted, upgrades it to full tracking via clarity('consent').
    loadClarity();


    const hasConsented = localStorage.getItem('cookieConsentAccepted');

    if (hasConsented === 'true') {
      grantConsent();
    } else if (hasConsented === 'false') {
      denyConsent();
    } else {
      // First-time visitor: show banner
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('cookieConsentAccepted', 'true');
    setShowBanner(false);
    grantConsent();
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsentAccepted', 'false');
    setShowBanner(false);
    denyConsent();
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-50">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 font-manrope">Cookie Consent</h3>
            <p className="text-gray-600 font-manrope text-sm">
              This site uses analytics cookies to understand how it is used. They are set only if you click "Accept All".{' '}
              <a href="/privacy" className="underline text-gray-900">Privacy notice</a>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Button
              variant="outline"
              onClick={handleDecline}
              className="border-gray-300 hover:bg-gray-100 font-manrope"
            >
              Decline
            </Button>
            <Button
              onClick={handleAcceptAll}
              className="bg-[#EA3E3A] hover:bg-[#F4A42C] text-white font-manrope"
            >
              Accept All
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
