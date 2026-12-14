import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase/admin";
import { getClientIp, isAllowedOrigin } from "@/lib/security/origin";
import { checkRateLimit } from "@/lib/security/rate-limit";

function sanitizePathKey(path: string): string {
  const clean = path.split("?")[0].trim() || "/";
  if (clean === "/") return "home";
  return clean
    .replace(/^\/+/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 80);
}

export async function POST(req: NextRequest) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const ip = getClientIp(req);
  if (!checkRateLimit(`visit:${ip}`, 60, 60 * 1000)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  try {
    const body = (await req.json()) as {
      path?: string;
      isNewSession?: boolean;
    };
    const rawPath = typeof body.path === "string" ? body.path : "/";
    if (rawPath.startsWith("/admin") || rawPath.startsWith("/api")) {
      return NextResponse.json({ ok: true });
    }

    const db = getAdminDb();
    if (!db) {
      return NextResponse.json({ ok: false });
    }

    const pageKey = sanitizePathKey(rawPath);
    const today = new Date().toISOString().slice(0, 10);

    const summaryUpdate: Record<string, unknown> = {
      totalPageViews: FieldValue.increment(1),
      [`pages.${pageKey}`]: FieldValue.increment(1),
      updatedAt: FieldValue.serverTimestamp(),
    };

    if (body.isNewSession) {
      summaryUpdate.uniqueVisitors = FieldValue.increment(1);
    }

    await Promise.all([
      db
        .collection("analytics")
        .doc("summary")
        .set(summaryUpdate, { merge: true }),
      db
        .collection("analytics")
        .doc(`daily_${today}`)
        .set(
          {
            date: today,
            views: FieldValue.increment(1),
            ...(body.isNewSession
              ? { visitors: FieldValue.increment(1) }
              : {}),
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true }
        ),
    ]);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
