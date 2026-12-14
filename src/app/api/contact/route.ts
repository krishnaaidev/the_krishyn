import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import crypto from "crypto";
import { enquirySchema } from "@/lib/validations/enquiry";
import { getAdminDb } from "@/lib/firebase/admin";
import { getSiteSettings } from "@/lib/firebase/public-data";
import { sendEnquiryNotification } from "@/lib/email/send-enquiry-notification";

// Simple in-memory rate limit & duplicate protection per server instance
const ipRateMap = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    const now = Date.now();
    const timestamps = (ipRateMap.get(ip) || []).filter(
      (ts) => now - ts < RATE_WINDOW_MS
    );

    if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        {
          error:
            "Too many enquiries sent recently. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const body = await req.json();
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

    // Honeypot triggered -> silently accept without storing or emailing
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ success: true, id: "filtered" });
    }

    // Duplicate submission check
    const fingerprint = crypto
      .createHash("sha256")
      .update(`${data.email.toLowerCase()}|${data.service}|${data.description}`)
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

    timestamps.push(now);
    ipRateMap.set(ip, timestamps);
    recentSubmissions.set(fingerprint, now);

    const db = getAdminDb();
    const settings = await getSiteSettings();
    const agencyEmail =
      process.env.AGENCY_NOTIFICATION_EMAIL || settings.contactEmail;

    let enquiryId = `local-${now}`;

    if (db) {
      const docRef = await db.collection("enquiries").add({
        name: data.name,
        email: data.email,
        company: data.company || "",
        service: data.service,
        budget: data.budget || "",
        timeline: data.timeline || "",
        description: data.description,
        referenceUrl: data.referenceUrl || "",
        status: "pending",
        createdAt: FieldValue.serverTimestamp(),
      });
      enquiryId = docRef.id;
    }

    await sendEnquiryNotification({
      id: enquiryId,
      name: data.name,
      email: data.email,
      company: data.company,
      service: data.service,
      budget: data.budget,
      timeline: data.timeline,
      description: data.description,
      referenceUrl: data.referenceUrl,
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
