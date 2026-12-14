import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import crypto from "node:crypto";
import { enquirySchema } from "@/lib/validations/enquiry";
import { getAdminDb } from "@/lib/firebase/admin";
import { getSiteSettings } from "@/lib/firebase/public-data";
import { sendEnquiryNotification } from "@/lib/email/send-enquiry-notification";
import { getClientIp, isAllowedOrigin } from "@/lib/security/origin";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { isSafeUrl, sanitizePlainText } from "@/lib/security/sanitize";

const recentSubmissions = new Map<string, number>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000;

async function verifyRecaptchaToken(token?: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // Skip only when server secret is not configured
  if (!token) return false;

  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    });
    const data = (await res.json()) as { success?: boolean; score?: number };
    return Boolean(data.success && (data.score ?? 1) >= 0.4);
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  try {
    const ip = getClientIp(req);
    if (!checkRateLimit(`contact:${ip}`, MAX_REQUESTS_PER_WINDOW, RATE_WINDOW_MS)) {
      return NextResponse.json(
        {
          error:
            "Too many enquiries sent recently. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const body = (await req.json()) as Record<string, unknown>;
    const recaptchaOk = await verifyRecaptchaToken(
      typeof body.captchaToken === "string" ? body.captchaToken : undefined
    );
    if (!recaptchaOk) {
      return NextResponse.json(
        { error: "CAPTCHA verification failed. Please try again." },
        { status: 400 }
      );
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check your form inputs and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ success: true, id: "filtered" });
    }

    if (data.referenceUrl && !isSafeUrl(data.referenceUrl)) {
      return NextResponse.json(
        { error: "Invalid reference URL protocol." },
        { status: 400 }
      );
    }

    const cleanName = sanitizePlainText(data.name, 120);
    const cleanEmail = data.email.trim().toLowerCase();
    const cleanCompany = sanitizePlainText(data.company || "", 120);
    const cleanBudget = sanitizePlainText(data.budget || "", 80);
    const cleanTimeline = sanitizePlainText(data.timeline || "", 80);
    const cleanDescription = sanitizePlainText(data.description, 4000);
    const cleanRef = data.referenceUrl?.trim() || "";

    const now = Date.now();
    const fingerprint = crypto
      .createHash("sha256")
      .update(`${cleanEmail}|${data.service}|${cleanDescription}`)
      .digest("hex");

    const lastSeen = recentSubmissions.get(fingerprint);
    if (lastSeen && now - lastSeen < DUPLICATE_WINDOW_MS) {
      return NextResponse.json(
        {
          error:
            "This enquiry has already been received. We will respond shortly.",
        },
        { status: 409 }
      );
    }
    recentSubmissions.set(fingerprint, now);

    const db = getAdminDb();
    const settings = await getSiteSettings();
    const agencyEmail =
      process.env.AGENCY_NOTIFICATION_EMAIL || settings.contactEmail;

    let enquiryId = `local-${now}`;

    if (db) {
      const docRef = await db.collection("enquiries").add({
        name: cleanName,
        email: cleanEmail,
        company: cleanCompany,
        service: data.service,
        budget: cleanBudget,
        timeline: cleanTimeline,
        description: cleanDescription,
        referenceUrl: cleanRef,
        utmSource: sanitizePlainText(data.utmSource || "", 120),
        utmMedium: sanitizePlainText(data.utmMedium || "", 120),
        utmCampaign: sanitizePlainText(data.utmCampaign || "", 120),
        status: "pending",
        createdAt: FieldValue.serverTimestamp(),
      });
      enquiryId = docRef.id;
    }

    await sendEnquiryNotification({
      id: enquiryId,
      name: cleanName,
      email: cleanEmail,
      company: cleanCompany,
      service: data.service,
      budget: cleanBudget,
      timeline: cleanTimeline,
      description: cleanDescription,
      referenceUrl: cleanRef,
      toEmail: agencyEmail,
    });

    return NextResponse.json(
      {
        success: true,
        id: enquiryId,
        message: "Thank you. Your project enquiry has been received.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Something went wrong while submitting your enquiry. Please try again or email us directly.",
      },
      { status: 500 }
    );
  }
}
