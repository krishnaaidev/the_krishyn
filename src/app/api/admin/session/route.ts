import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/firebase/auth-server";

export async function GET(req: NextRequest) {
  try {
    const admin = await verifyAdminRequest(req);
    if (!admin) {
      return NextResponse.json(
        { authorized: false, error: "Unauthorized admin access." },
        { status: 401 }
      );
    }
    return NextResponse.json({ authorized: true, user: admin });
  } catch (err) {
    return NextResponse.json(
      {
        authorized: false,
        error: err instanceof Error ? err.message : "Session check failed.",
      },
      { status: 500 }
    );
  }
}
