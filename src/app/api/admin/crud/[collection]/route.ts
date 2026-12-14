import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { FieldValue } from "firebase-admin/firestore";
import { verifyAdminRequest } from "@/lib/firebase/auth-server";
import { getAdminDb } from "@/lib/firebase/admin";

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

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ collection: string }> }
) {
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
    const body = await req.json();
    const { id, ...payload } = body as Record<string, unknown>;

    const record = {
      ...payload,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    if (collection === "siteSettings" || (typeof id === "string" && id.length > 0)) {
      const docId = collection === "siteSettings" ? "main" : (id as string);
      await db.collection(collection).doc(docId).set(record, { merge: true });
      revalidatePath("/", "layout");
      return NextResponse.json({ id: docId, success: true }, { status: 201 });
    }

    const ref = await db.collection(collection).add(record);
    revalidatePath("/", "layout");
    return NextResponse.json({ id: ref.id, success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: `Failed to create item in ${collection}.` },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ collection: string }> }
) {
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
    const body = await req.json();
    const { id, ...updates } = body as Record<string, unknown>;
    const docId = collection === "siteSettings" ? "main" : (id as string);

    if (!docId) {
      return NextResponse.json({ error: "Missing document id" }, { status: 400 });
    }

    await db
      .collection(collection)
      .doc(docId)
      .set(
        {
          ...updates,
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

    revalidatePath("/", "layout");
    return NextResponse.json({ id: docId, success: true });
  } catch {
    return NextResponse.json(
      { error: `Failed to update item in ${collection}.` },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ collection: string }> }
) {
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
    if (!id) {
      return NextResponse.json({ error: "Missing document id" }, { status: 400 });
    }

    await db.collection(collection).doc(id).delete();
    revalidatePath("/", "layout");
    return NextResponse.json({ id, deleted: true });
  } catch {
    return NextResponse.json(
      { error: `Failed to delete item from ${collection}.` },
      { status: 500 }
    );
  }
}
