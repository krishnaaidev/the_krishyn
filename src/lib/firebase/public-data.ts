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
  FilmItem,
  PhotoItem,
  Project,
  ServiceItem,
  SiteSettings,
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
    const data = snap.data() as Partial<SiteSettings>;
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

    return snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<ServiceItem, "id">),
    }));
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
    const snap = await db
      .collection("projects")
      .where("published", "==", true)
      .orderBy("createdAt", "desc")
      .get();

    if (snap.empty) return DEFAULT_PROJECTS.filter((p) => p.published);

    return snap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...(data as Omit<Project, "id" | "createdAt" | "updatedAt">),
        createdAt: serializeTimestamp(data.createdAt),
        updatedAt: serializeTimestamp(data.updatedAt),
      };
    });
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

    if (snap.empty) {
      return DEFAULT_PHOTOS.filter((p) => p.published).sort(
        (a, b) => a.sortOrder - b.sortOrder
      );
    }

    return snap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...(data as Omit<PhotoItem, "id" | "createdAt">),
        createdAt: serializeTimestamp(data.createdAt),
      };
    });
  } catch {
    return DEFAULT_PHOTOS.filter((p) => p.published).sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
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

    if (snap.empty) return DEFAULT_FILMS.filter((f) => f.published);

    return snap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        ...(data as Omit<FilmItem, "id" | "createdAt">),
        createdAt: serializeTimestamp(data.createdAt),
      };
    });
  } catch {
    return DEFAULT_FILMS.filter((f) => f.published);
  }
}
