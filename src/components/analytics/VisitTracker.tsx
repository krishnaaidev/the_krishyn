"use client";

import { useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";

export function VisitTracker() {
  const pathname = usePathname();

  const trackVisit = useCallback(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    try {
      const consent = localStorage.getItem("krishyn_cookie_consent");
      if (consent === "essential") return;
    } catch {
      // Ignore
    }

    let isNewSession = false;
    try {
      if (!sessionStorage.getItem("krishyn_visited")) {
        sessionStorage.setItem("krishyn_visited", "1");
        isNewSession = true;
      }
    } catch {
      // Ignore
    }

    fetch("/api/analytics/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname, isNewSession }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  useEffect(() => {
    trackVisit();
    window.addEventListener("krishyn-consent-updated", trackVisit);
    return () =>
      window.removeEventListener("krishyn-consent-updated", trackVisit);
  }, [trackVisit]);

  return null;
}
