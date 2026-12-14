"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    let isNewSession = false;
    try {
      if (!sessionStorage.getItem("krishyn_visited")) {
        sessionStorage.setItem("krishyn_visited", "1");
        isNewSession = true;
      }
    } catch {
      // Ignore storage access errors
    }

    fetch("/api/analytics/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname, isNewSession }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
