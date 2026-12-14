import { cacheLife } from "next/cache";
import {
  DEFAULT_FILMS,
  DEFAULT_PHOTOS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
} from "@/config/site";
import { getAdminDb } from "@/lib/firebase/admin";
import type {
  BlogPost,
  DesignItem,
  FilmItem,
  PhotoItem,
  Project,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from "@/types";

function serializeTimestamp(val: unknown): string {
  if (!val) return "2026-01-01T00:00:00.000Z";
  if (typeof val === "string") return val;
  if (typeof val === "object" && val !== null && "toDate" in val) {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return "2026-01-01T00:00:00.000Z";
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  const db = getAdminDb();
  if (!db) return DEFAULT_SITE_SETTINGS;

  try {
    const snap = await db.collection("siteSettings").doc("main").get();
    if (!snap.exists) return DEFAULT_SITE_SETTINGS;
    const raw = snap.data() as Record<string, unknown>;
    const {
      createdAt: _c,
      updatedAt: _u,
      ...data
    } = raw as Partial<SiteSettings> & {
      createdAt?: unknown;
      updatedAt?: unknown;
    };
    void _c;
    void _u;
    return {
      ...DEFAULT_SITE_SETTINGS,
      ...data,
      socialLinks: {
        ...DEFAULT_SITE_SETTINGS.socialLinks,
        ...(data.socialLinks || {}),
      },
      founderInformation: {
        ...DEFAULT_SITE_SETTINGS.founderInformation,
        ...(data.founderInformation || {}),
      },
      homepageContent: {
        ...DEFAULT_SITE_SETTINGS.homepageContent,
        ...(data.homepageContent || {}),
      },
      SEOSettings: {
        ...DEFAULT_SITE_SETTINGS.SEOSettings,
        ...(data.SEOSettings || {}),
      },
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getPublishedServices(): Promise<ServiceItem[]> {
  "use cache";
  cacheLife("minutes");
  const db = getAdminDb();
  if (!db) {
    return DEFAULT_SERVICES.filter((s) => s.published).sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
  }

  try {
    const snap = await db
      .collection("services")
      .where("published", "==", true)
      .orderBy("sortOrder", "asc")
      .get();

    if (snap.empty) {
      return DEFAULT_SERVICES.filter((s) => s.published).sort(
        (a, b) => a.sortOrder - b.sortOrder
      );
    }

    return snap.docs.map((doc) => {
      const { createdAt: _c, updatedAt: _u, ...rest } = doc.data() as Record<
        string,
        unknown
      >;
      void _c;
      void _u;
      return {
        id: doc.id,
        ...(rest as Omit<ServiceItem, "id">),
      };
    });
  } catch {
    return DEFAULT_SERVICES.filter((s) => s.published).sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
  }
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceItem | null> {
  const services = await getPublishedServices();
  return services.find((s) => s.slug === slug) ?? null;
}

export async function getPublishedProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("minutes");
  const db = getAdminDb();
  if (!db) return DEFAULT_PROJECTS.filter((p) => p.published);

  try {
    const [projSnap, photoSnap, filmSnap, designSnap] = await Promise.all([
      db
        .collection("projects")
        .where("published", "==", true)
        .orderBy("createdAt", "desc")
        .get(),
      db.collection("photography").where("published", "==", true).get(),
      db.collection("films").where("published", "==", true).get(),
      db.collection("designs").where("published", "==", true).get(),
    ]);

    const baseProjects: Project[] = projSnap.empty
      ? DEFAULT_PROJECTS.filter((p) => p.published)
      : projSnap.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            ...(data as Omit<Project, "id" | "createdAt" | "updatedAt">),
            createdAt: serializeTimestamp(data.createdAt),
            updatedAt: serializeTimestamp(data.updatedAt),
          };
        });

    const photoProjects: Project[] = photoSnap.docs
      .filter((doc) => !doc.id.startsWith("demo-photo-"))
      .map((doc) => {
        const data = doc.data() as Omit<PhotoItem, "id" | "createdAt">;
        const createdAt = serializeTimestamp(
          (doc.data() as { createdAt?: unknown }).createdAt
        );
        return {
          id: `photo-${doc.id}`,
          title: data.title,
          slug: `photo-${doc.id}`,
          category: "Photography",
          year: createdAt.slice(0, 4) || "2026",
          shortDescription:
            data.caption || `${data.category} photography by The Krishyn.`,
          description:
            data.caption || `${data.category} photography by The Krishyn.`,
          coverImage: data.imageUrl,
          gallery: [data.imageUrl],
          technologies: [data.category, data.camera, data.lens, data.location].filter(
            (v): v is string => Boolean(v)
          ),
          projectType: "Completed",
          isDemo: false,
          featured: Boolean(data.featured),
          published: true,
          createdAt,
          updatedAt: createdAt,
        };
      });

    const filmProjects: Project[] = filmSnap.docs
      .filter((doc) => !doc.id.startsWith("demo-film-"))
      .map((doc) => {
        const data = doc.data() as Omit<FilmItem, "id" | "createdAt">;
        const createdAt = serializeTimestamp(
          (doc.data() as { createdAt?: unknown }).createdAt
        );
        return {
          id: `film-${doc.id}`,
          title: data.title,
          slug: `film-${doc.id}`,
          category: "Film",
          year: data.year || createdAt.slice(0, 4) || "2026",
          shortDescription: data.description,
          description: data.description,
          coverImage: data.thumbnail,
          gallery: [data.thumbnail],
          technologies: [data.category, data.role, data.duration].filter(
            (v): v is string => Boolean(v)
          ),
          liveUrl: data.videoUrl,
          projectType: "Completed",
          isDemo: false,
          featured: Boolean(data.featured),
          published: true,
          createdAt,
          updatedAt: createdAt,
        };
      });

    const designProjects: Project[] = designSnap.docs.map((doc) => {
      const data = doc.data() as Omit<DesignItem, "id" | "createdAt">;
      const createdAt = serializeTimestamp(
        (doc.data() as { createdAt?: unknown }).createdAt
      );
      return {
        id: `design-${doc.id}`,
        title: data.title,
        slug: `design-${doc.id}`,
        category: "Design",
        year: data.year || createdAt.slice(0, 4) || "2026",
        shortDescription:
          data.description || `${data.category} design by The Krishyn.`,
        description:
          data.description || `${data.category} design by The Krishyn.`,
        coverImage: data.imageUrl,
        gallery: [data.imageUrl],
        technologies: [data.category, ...(data.tools || [])].filter(Boolean),
        projectType: data.client ? "Client" : "Completed",
        isDemo: false,
        featured: Boolean(data.featured),
        published: true,
        createdAt,
        updatedAt: createdAt,
      };
    });

    return [
      ...designProjects,
      ...photoProjects,
      ...filmProjects,
      ...baseProjects,
    ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return DEFAULT_PROJECTS.filter((p) => p.published);
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getPublishedProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function getPublishedPhotos(): Promise<PhotoItem[]> {
  "use cache";
  cacheLife("minutes");
  const db = getAdminDb();
  if (!db) {
    return DEFAULT_PHOTOS.filter((p) => p.published).sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
  }

  try {
    const snap = await db
      .collection("photography")
      .where("published", "==", true)
      .orderBy("sortOrder", "asc")
      .get();

    if (snap.empty) return [];

    return snap.docs.map((doc) => {
      const data = doc.data();
      const { updatedAt: _u, ...rest } = data as Record<string, unknown>;
      void _u;
      return {
        id: doc.id,
        ...(rest as Omit<PhotoItem, "id" | "createdAt">),
        createdAt: serializeTimestamp(data.createdAt),
      };
    });
  } catch {
    return [];
  }
}

export async function getPublishedFilms(): Promise<FilmItem[]> {
  "use cache";
  cacheLife("minutes");
  const db = getAdminDb();
  if (!db) return DEFAULT_FILMS.filter((f) => f.published);

  try {
    const snap = await db
      .collection("films")
      .where("published", "==", true)
      .orderBy("createdAt", "desc")
      .get();

    if (snap.empty) return [];

    return snap.docs.map((doc) => {
      const data = doc.data();
      const { updatedAt: _u, ...rest } = data as Record<string, unknown>;
      void _u;
      return {
        id: doc.id,
        ...(rest as Omit<FilmItem, "id" | "createdAt">),
        createdAt: serializeTimestamp(data.createdAt),
      };
    });
  } catch {
    return [];
  }
}

export async function getPublishedBlogs(): Promise<BlogPost[]> {
  "use cache";
  cacheLife("minutes");
  const db = getAdminDb();
  if (!db) return [];

  try {
    const snap = await db
      .collection("blogs")
      .where("published", "==", true)
      .get();

    if (snap.empty) return [];

    return snap.docs
      .map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...(data as Omit<BlogPost, "id" | "createdAt" | "updatedAt">),
          createdAt: serializeTimestamp(data.createdAt),
          updatedAt: serializeTimestamp(data.updatedAt),
        };
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const blogs = await getPublishedBlogs();
  return blogs.find((b) => b.slug === slug) ?? null;
}

export async function getPublishedDesigns(): Promise<DesignItem[]> {
  "use cache";
  cacheLife("minutes");
  const db = getAdminDb();
  if (!db) return [];

  try {
    const snap = await db
      .collection("designs")
      .where("published", "==", true)
      .get();

    if (snap.empty) return [];

    return snap.docs
      .map((doc) => {
        const data = doc.data();
        const { updatedAt: _u, ...rest } = data as Record<string, unknown>;
        void _u;
        return {
          id: doc.id,
          ...(rest as Omit<DesignItem, "id" | "createdAt">),
          createdAt: serializeTimestamp(data.createdAt),
        };
      })
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  } catch {
    return [];
  }
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("minutes");
  const db = getAdminDb();
  if (!db) return [];

  try {
    const snap = await db
      .collection("testimonials")
      .where("published", "==", true)
      .get();

    if (snap.empty) return [];

    return snap.docs.map((doc) => {
      const { createdAt: _c, updatedAt: _u, ...rest } = doc.data() as Record<
        string,
        unknown
      >;
      void _c;
      void _u;
      return {
        id: doc.id,
        ...(rest as Omit<Testimonial, "id">),
      };
    });
  } catch {
    return [];
  }
}
