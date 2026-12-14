import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/firebase/auth-server";
import { getAdminDb } from "@/lib/firebase/admin";

export async function GET(req: NextRequest) {
  const admin = await verifyAdminRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getAdminDb();
  if (!db) {
    return NextResponse.json(
      { error: "Firebase Admin is not configured." },
      { status: 500 }
    );
  }

  try {
    const [
      projectsSnap,
      enquiriesSnap,
      photosSnap,
      filmsSnap,
      blogsSnap,
      designsSnap,
    ] = await Promise.all([
      db.collection("projects").get(),
      db.collection("enquiries").get(),
      db.collection("photography").get(),
      db.collection("films").get(),
      db.collection("blogs").get(),
      db.collection("designs").get(),
    ]);

    const publishedProjects = projectsSnap.docs.filter(
      (d) => d.data().published === true
    ).length;
    const pendingEnquiries = enquiriesSnap.docs.filter(
      (d) => d.data().status === "pending"
    ).length;
    const publishedFilms = filmsSnap.docs.filter(
      (d) => d.data().published === true
    ).length;
    const publishedBlogs = blogsSnap.docs.filter(
      (d) => d.data().published === true
    ).length;

    return NextResponse.json({
      totalProjects: projectsSnap.size,
      publishedProjects,
      totalEnquiries: enquiriesSnap.size,
      pendingEnquiries,
      totalPhotos: photosSnap.size,
      publishedFilms,
      totalBlogs: blogsSnap.size,
      publishedBlogs,
      totalDesigns: designsSnap.size,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to load dashboard statistics." },
      { status: 500 }
    );
  }
}
