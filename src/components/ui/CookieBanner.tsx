"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const CONSENT_KEY = "krishyn_cookie_consent";

function subscribe(callback: () => void) {
  window.addEventListener("krishyn-consent-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("krishyn-consent-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): boolean {
  try {
    return !localStorage.getItem(CONSENT_KEY);
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export function CookieBanner() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const choose = (choice: "accepted" | "essential") => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
      window.dispatchEvent(new Event("krishyn-consent-updated"));
    } catch {
      // Ignore
    }
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and analytics consent"
      data-no-print="true"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#171719]/95 p-5 text-[#F5F3EF] shadow-2xl backdrop-blur-md sm:left-6 sm:right-auto"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2 text-xs leading-relaxed text-[#8C8C94]">
          <p className="font-display text-sm font-semibold text-[#F5F3EF]">
            Privacy &amp; Essential Cookies
          </p>
          <p>
            We use essential session storage for security and optional aggregate
            page-view counts (no ad trackers). See our{" "}
            <Link href="/cookie-policy" className="text-[#C5F467] underline">
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="text-[#C5F467] underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={() => choose("essential")}
          aria-label="Dismiss cookie banner"
          className="rounded-full p-1 text-[#8C8C94] hover:text-[#F5F3EF] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="rounded-full bg-[#C5F467] px-4 py-2 text-xs font-semibold text-[#0B0B0D] hover:bg-[#d4fa82] cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => choose("essential")}
          className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-[#F5F3EF] hover:border-[#C5F467] cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
