"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "auto";
    }

    const storageKey = `krishyn_scroll_${pathname}`;
    const navEntry = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;
    const isReload = navEntry?.type === "reload";

    if (isReload && !window.location.hash) {
      try {
        const savedY = Number(sessionStorage.getItem(storageKey));
        if (Number.isFinite(savedY) && savedY > 0) {
          requestAnimationFrame(() => {
            window.scrollTo({ top: savedY, behavior: "instant" as ScrollBehavior });
          });
        }
      } catch {
        // Ignore storage access errors
      }
    }

    const saveScroll = () => {
      try {
        sessionStorage.setItem(storageKey, String(window.scrollY));
      } catch {
        // Ignore
      }
    };

    window.addEventListener("scroll", saveScroll, { passive: true });
    window.addEventListener("beforeunload", saveScroll);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    return () => {
      window.removeEventListener("scroll", saveScroll);
      window.removeEventListener("beforeunload", saveScroll);
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [pathname]);

  return <>{children}</>;
}
