import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { FieldValue } from "firebase-admin/firestore";
import { verifyAdminRequest, type VerifiedAdmin } from "@/lib/firebase/auth-server";
import { getAdminDb } from "@/lib/firebase/admin";
import { isAllowedOrigin } from "@/lib/security/origin";
import { isValidDocId, sanitizeCrudPayload } from "@/lib/security/sanitize";

const ALLOWED_COLLECTIONS = new Set([
  "projects",
  "services",
  "photography",
  "films",
  "designs",
  "blogs",
  "testimonials",
  "enquiries",
  "siteSettings",
]);

function serializeDoc(doc: FirebaseFirestore.DocumentSnapshot) {
  const data = doc.data() || {};
  const result: Record<string, unknown> = { id: doc.id };
  for (const [key, value] of Object.entries(data)) {
    if (
      value &&
      typeof value === "object" &&
      "toDate" in value &&
      typeof (value as { toDate: () => Date }).toDate === "function"
    ) {
      result[key] = (value as { toDate: () => Date }).toDate().toISOString();
    } else {
      result[key] = value;
    }
  }
  return result;
}

async function logAdminAction(
  db: FirebaseFirestore.Firestore,
  admin: VerifiedAdmin,
  action: "create" | "update" | "delete",
  collection: string,
  docId: string
) {
  try {
    await db.collection("adminLogs").add({
      actorUid: admin.uid,
      actorEmail: admin.email || "",
      actorRole: admin.role,
      action,
      collection,
      docId,
      createdAt: FieldValue.serverTimestamp(),
    });
  } catch {
    // Non-blocking audit log
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ collection: string }> }
) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const admin = await verifyAdminRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { collection } = await context.params;
  if (!ALLOWED_COLLECTIONS.has(collection)) {
    return NextResponse.json({ error: "Invalid collection" }, { status: 400 });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json(
      { error: "Firebase Admin is not configured." },
      { status: 500 }
    );
  }

  try {
    const snap = await db.collection(collection).get();
    const items = snap.docs.map(serializeDoc);
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json(
      { error: `Failed to fetch ${collection}.` },
      { status: 500 }
    );
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ collection: string }> }
) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const admin = await verifyAdminRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { collection } = await context.params;
  if (!ALLOWED_COLLECTIONS.has(collection)) {
    return NextResponse.json({ error: "Invalid collection" }, { status: 400 });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json(
      { error: "Firebase Admin is not configured." },
      { status: 500 }
    );
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const { id, ...rawPayload } = body;
    const sanitized = sanitizeCrudPayload(rawPayload);

    const record = {
      ...sanitized,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    if (collection === "siteSettings" || isValidDocId(id)) {
      const docId = collection === "siteSettings" ? "main" : (id as string);
      await db.collection(collection).doc(docId).set(record, { merge: true });
      await logAdminAction(db, admin, "create", collection, docId);
      revalidatePath("/", "layout");
      return NextResponse.json({ id: docId, success: true }, { status: 201 });
    }

    const ref = await db.collection(collection).add(record);
    await logAdminAction(db, admin, "create", collection, ref.id);
    revalidatePath("/", "layout");
    return NextResponse.json({ id: ref.id, success: true }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : `Failed to create item in ${collection}.`,
      },
      { status: 400 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ collection: string }> }
) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const admin = await verifyAdminRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { collection } = await context.params;
  if (!ALLOWED_COLLECTIONS.has(collection)) {
    return NextResponse.json({ error: "Invalid collection" }, { status: 400 });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json(
      { error: "Firebase Admin is not configured." },
      { status: 500 }
    );
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const { id, ...rawUpdates } = body;
    const docId = collection === "siteSettings" ? "main" : id;

    if (!isValidDocId(docId)) {
      return NextResponse.json({ error: "Invalid document id" }, { status: 400 });
    }

    const sanitized = sanitizeCrudPayload(rawUpdates);

    await db
      .collection(collection)
      .doc(docId)
      .set(
        {
          ...sanitized,
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

    await logAdminAction(db, admin, "update", collection, docId);
    revalidatePath("/", "layout");
    return NextResponse.json({ id: docId, success: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : `Failed to update item in ${collection}.`,
      },
      { status: 400 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ collection: string }> }
) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const admin = await verifyAdminRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { collection } = await context.params;
  if (!ALLOWED_COLLECTIONS.has(collection)) {
    return NextResponse.json({ error: "Invalid collection" }, { status: 400 });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json(
      { error: "Firebase Admin is not configured." },
      { status: 500 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!isValidDocId(id)) {
      return NextResponse.json({ error: "Invalid document id" }, { status: 400 });
    }

    await db.collection(collection).doc(id).delete();
    await logAdminAction(db, admin, "delete", collection, id);
    revalidatePath("/", "layout");
    return NextResponse.json({ id, deleted: true });
  } catch {
    return NextResponse.json(
      { error: `Failed to delete item from ${collection}.` },
      { status: 500 }
    );
  }
}
