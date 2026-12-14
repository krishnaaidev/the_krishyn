import type { MetadataRoute } from "next";
import {
  getPublishedBlogs,
  getPublishedProjects,
  getPublishedServices,
} from "@/lib/firebase/public-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://thekrishyn.com";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/work",
    "/designs",
    "/photography",
    "/films",
    "/blog",
    "/playground",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cookie-policy",
    "/refund-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const [services, projects, blogs] = await Promise.all([
    getPublishedServices(),
    getPublishedProjects(),
    getPublishedBlogs(),
  ]);

  const serviceRoutes = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
    lastModified: new Date(p.updatedAt || p.createdAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = blogs.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(b.updatedAt || b.createdAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...blogRoutes];
}
