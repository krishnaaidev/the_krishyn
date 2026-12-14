import { NextRequest, NextResponse } from "next/server";
import {
  getPublishedBlogs,
  getPublishedDesigns,
  getPublishedProjects,
  getPublishedServices,
} from "@/lib/firebase/public-data";
import { getClientIp } from "@/lib/security/origin";
import { checkRateLimit } from "@/lib/security/rate-limit";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`search:${ip}`, 60, 60 * 1000)) {
    return NextResponse.json({ results: [] }, { status: 429 });
  }

  const q = new URL(req.url).searchParams.get("q")?.trim().toLowerCase() || "";
  if (q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  const [services, projects, designs, blogs] = await Promise.all([
    getPublishedServices(),
    getPublishedProjects(),
    getPublishedDesigns(),
    getPublishedBlogs(),
  ]);

  const staticPages = [
    { title: "Home", category: "Page", url: "/" },
    { title: "About The Krishyn & Suman Krishna", category: "Page", url: "/about" },
    { title: "Services", category: "Page", url: "/services" },
    { title: "Work & Case Studies", category: "Page", url: "/work" },
    { title: "Designs", category: "Page", url: "/designs" },
    { title: "Photography", category: "Page", url: "/photography" },
    { title: "Films & Videography", category: "Page", url: "/films" },
    { title: "Blog & Journal", category: "Page", url: "/blog" },
    { title: "Creative Playground", category: "Page", url: "/playground" },
    { title: "Contact & Project Enquiry", category: "Page", url: "/contact" },
  ];

  const items = [
    ...staticPages,
    ...services.map((s) => ({
      title: s.title,
      category: "Service",
      url: `/services/${s.slug}`,
    })),
    ...projects.map((p) => ({
      title: p.title,
      category: p.category,
      url: `/work/${p.slug}`,
    })),
    ...designs.map((d) => ({
      title: d.title,
      category: `Design • ${d.category}`,
      url: "/designs",
    })),
    ...blogs.map((b) => ({
      title: b.title,
      category: `Blog • ${b.category}`,
      url: `/blog/${b.slug}`,
    })),
  ];

  const results = items
    .filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    )
    .slice(0, 12);

  return NextResponse.json({ results });
}
