"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement | string,
        opts: Record<string, unknown>,
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
    __turnstileLoad?: () => void;
  }
}

interface Props {
  onToken: (token: string) => void;
  onError?: () => void;
}

export default function TurnstileWidget({ onToken, onError }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (!siteKey) {
      console.error("NEXT_PUBLIC_TURNSTILE_SITE_KEY not set");
      return;
    }

    const renderWidget = () => {
      if (!ref.current || !window.turnstile) return;
      widgetId.current = window.turnstile.render(ref.current, {
        sitekey: siteKey,
        size: "invisible",
        callback: (token: string) => onToken(token),
        "error-callback": () => onError?.(),
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existing = document.querySelector(
        'script[src*="challenges.cloudflare.com/turnstile"]',
      );
      if (!existing) {
        const script = document.createElement("script");
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=__turnstileLoad";
        script.async = true;
        script.defer = true;
        window.__turnstileLoad = renderWidget;
        document.head.appendChild(script);
      } else {
        const poll = window.setInterval(() => {
          if (window.turnstile) {
            window.clearInterval(poll);
            renderWidget();
          }
        }, 100);
        window.setTimeout(() => window.clearInterval(poll), 5000);
      }
    }

    return () => {
      if (widgetId.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetId.current);
        } catch {}
      }
    };
  }, [onToken, onError]);

  return <div ref={ref} />;
}
