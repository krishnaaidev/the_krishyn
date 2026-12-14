import { NextRequest } from "next/server";

export function isAllowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // Same-origin or server-to-server requests without Origin header

  try {
    const originHost = new URL(origin).hostname.toLowerCase();
    const requestHost =
      req.headers.get("host")?.split(":")[0].toLowerCase() || "";

    if (originHost === requestHost) return true;
    if (
      process.env.NODE_ENV !== "production" &&
      (originHost === "localhost" || originHost === "127.0.0.1")
    ) {
      return true;
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    if (siteUrl && new URL(siteUrl).hostname.toLowerCase() === originHost) {
      return true;
    }

    return false;
  } catch {
    return false;
  }
}

export function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}
