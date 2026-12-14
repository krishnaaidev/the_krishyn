"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_KEY = "krishyn_theme";

function subscribe(callback: () => void) {
  window.addEventListener("krishyn-theme-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("krishyn-theme-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): boolean {
  try {
    return localStorage.getItem(THEME_KEY) === "light";
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (light) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [light]);

  const toggle = () => {
    try {
      localStorage.setItem(THEME_KEY, light ? "dark" : "light");
      window.dispatchEvent(new Event("krishyn-theme-updated"));
    } catch {
      // Ignore
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      title={light ? "Dark mode" : "Light mode"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F5F3EF] transition-colors hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer"
    >
      {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}
