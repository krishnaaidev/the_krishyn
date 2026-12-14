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
    const today = new Date().toISOString().slice(0, 10);
    const [
      projectsSnap,
      enquiriesSnap,
      photosSnap,
      filmsSnap,
      blogsSnap,
      designsSnap,
      analyticsSummarySnap,
      analyticsDailySnap,
    ] = await Promise.all([
      db.collection("projects").get(),
      db.collection("enquiries").get(),
      db.collection("photography").get(),
      db.collection("films").get(),
      db.collection("blogs").get(),
      db.collection("designs").get(),
      db.collection("analytics").doc("summary").get(),
      db.collection("analytics").doc(`daily_${today}`).get(),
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

    const summaryData = analyticsSummarySnap.data() || {};
    const dailyData = analyticsDailySnap.data() || {};
    const pagesMap = (summaryData.pages as Record<string, number>) || {};
    const topPages = Object.entries(pagesMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([page, views]) => ({
        page: page === "home" ? "/" : `/${page.replace(/_/g, "/")}`,
        views,
      }));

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
      uniqueVisitors: (summaryData.uniqueVisitors as number) || 0,
      totalPageViews: (summaryData.totalPageViews as number) || 0,
      todayViews: (dailyData.views as number) || 0,
      todayVisitors: (dailyData.visitors as number) || 0,
      topPages,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to load dashboard statistics." },
      { status: 500 }
    );
  }
}
