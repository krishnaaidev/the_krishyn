import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PhotographyGalleryClient } from "@/components/gallery/PhotographyGalleryClient";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import {
  getPublishedPhotos,
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Photography",
  description:
    "Editorial, portrait, street, nature, travel, lifestyle, and event photography by The Krishyn.",
};

export default async function PhotographyPage() {
  const [settings, services, photos] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getPublishedPhotos(),
  ]);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-[#0B0B0D] pt-36 pb-24 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
              Visual Archive
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Photography
            </h1>
            <p className="max-w-2xl text-base text-[#8C8C94] sm:text-lg">
              Light, timing, and atmosphere across portraits, street studies,
              landscapes, and live moments. Click any frame to inspect in full
              screen.{" "}
              {settings.socialLinks.photographyInstagram && (
                <a
                  href={settings.socialLinks.photographyInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C5F467] hover:underline"
                >
                  Follow @bruh.vision on Instagram &rarr;
                </a>
              )}
            </p>
          </div>

          <PhotographyGalleryClient photos={photos} />
        </div>
      </section>

      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
