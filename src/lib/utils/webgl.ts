"use client";

let cachedWebglSupport: boolean | null = null;

/**
 * Checks WebGL availability once and immediately releases the probe context
 * so mobile browsers do not accumulate stray WebGL contexts.
 */
export function isWebGLSupported(): boolean {
  if (typeof document === "undefined") return false;
  if (cachedWebglSupport !== null) return cachedWebglSupport;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl");

    if (!gl) {
      cachedWebglSupport = false;
      return false;
    }

    const loseContext = gl.getExtension("WEBGL_lose_context");
    loseContext?.loseContext();
    cachedWebglSupport = true;
    return true;
  } catch {
    cachedWebglSupport = false;
    return false;
  }
}

export function subscribeTheme(cb: () => void): () => void {
  window.addEventListener("krishyn-theme-updated", cb);
  return () => {
    window.removeEventListener("krishyn-theme-updated", cb);
  };
}

export function getIsLightTheme(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.getAttribute("data-theme") === "light";
}
