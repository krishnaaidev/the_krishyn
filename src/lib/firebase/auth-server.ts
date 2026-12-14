import { NextRequest } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";

export interface VerifiedAdmin {
  uid: string;
  email?: string;
  role: string;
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

  const auth = getAdminAuth();
  if (!auth) return null;

  try {
    const decoded = await auth.verifyIdToken(idToken, false);

    if (decoded.admin === true) {
      return {
        uid: decoded.uid,
        email: decoded.email,
        role: (decoded.role as string) || "admin",
      };
    }

    const db = getAdminDb();
    if (!db) return null;

    const adminDoc = await db.collection("adminUsers").doc(decoded.uid).get();
    if (!adminDoc.exists) return null;

    const data = adminDoc.data();
    if (data?.active === true) {
      return {
        uid: decoded.uid,
        email: decoded.email,
        role: (data.role as string) || "admin",
      };
    }

    return null;
  } catch {
    return null;
  }
}
