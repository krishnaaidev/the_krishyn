import crypto from "node:crypto";
import { NextRequest } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";

export interface VerifiedAdmin {
  uid: string;
  email?: string;
  role: string;
}

interface FirebaseJwtPayload {
  aud?: string;
  iss?: string;
  sub?: string;
  exp?: number;
  iat?: number;
  email?: string;
  admin?: boolean;
  role?: string;
}

let cachedCerts: { keys: Record<string, string>; expiresAt: number } | null =
  null;

async function getGooglePublicCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (cachedCerts && now < cachedCerts.expiresAt) {
    return cachedCerts.keys;
  }

  const res = await fetch(
    "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com",
    { cache: "no-store" }
  );
  if (!res.ok) {
    throw new Error("Failed to fetch Firebase public certificates");
  }

  const keys = (await res.json()) as Record<string, string>;
  const cacheControl = res.headers.get("cache-control") || "";
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const maxAgeMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600 * 1000;

  cachedCerts = { keys, expiresAt: now + maxAgeMs };
  return keys;
}

function base64UrlDecode(segment: string): Buffer {
  const pad = segment.length % 4 === 0 ? "" : "=".repeat(4 - (segment.length % 4));
  return Buffer.from(
    segment.replace(/-/g, "+").replace(/_/g, "/") + pad,
    "base64"
  );
}

async function verifyFirebaseIdToken(
  idToken: string,
  projectId: string
): Promise<FirebaseJwtPayload | null> {
  const parts = idToken.split(".");
  if (parts.length !== 3) return null;

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = JSON.parse(base64UrlDecode(headerB64).toString("utf8")) as {
    alg?: string;
    kid?: string;
  };

  if (header.alg !== "RS256" || !header.kid) return null;

  const certs = await getGooglePublicCerts();
  const certPem = certs[header.kid];
  if (!certPem) return null;

  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();

  const signature = base64UrlDecode(signatureB64);
  if (!verifier.verify(certPem, signature)) return null;

  const payload = JSON.parse(
    base64UrlDecode(payloadB64).toString("utf8")
  ) as FirebaseJwtPayload;

  const nowSec = Math.floor(Date.now() / 1000);
  if (
    payload.aud !== projectId ||
    payload.iss !== `https://securetoken.google.com/${projectId}` ||
    !payload.sub ||
    !payload.exp ||
    payload.exp <= nowSec
  ) {
    return null;
  }

  return payload;
}

/**
 * Verifies a Firebase ID token from the Authorization Bearer header
 * and confirms the user has admin privileges via custom claims or `adminUsers`.
 */
export async function verifyAdminRequest(
  req: NextRequest
): Promise<VerifiedAdmin | null> {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;

  const idToken = authHeader.slice(7).trim();
  if (!idToken) return null;

  const projectId =
    process.env.FIREBASE_PROJECT_ID ||
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) return null;

  try {
    const decoded = await verifyFirebaseIdToken(idToken, projectId);
    if (!decoded?.sub) return null;

    if (decoded.admin === true) {
      return {
        uid: decoded.sub,
        email: decoded.email,
        role: decoded.role || "admin",
      };
    }

    const db = getAdminDb();
    if (!db) return null;

    const adminDoc = await db.collection("adminUsers").doc(decoded.sub).get();
    if (!adminDoc.exists) return null;

    const data = adminDoc.data();
    if (data?.active === true) {
      return {
        uid: decoded.sub,
        email: decoded.email,
        role: (data.role as string) || "admin",
      };
    }

    return null;
  } catch {
    return null;
  }
}
