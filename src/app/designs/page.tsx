import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { DesignsGalleryClient } from "@/components/gallery/DesignsGalleryClient";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import {
  getPublishedDesigns,
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Designs",
  description:
    "Brand identity, graphic design, UI/UX systems, posters, and visual direction by The Krishyn.",
};

export default async function DesignsPage() {
  const [settings, services, designs] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getPublishedDesigns(),
  ]);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-[#0B0B0D] pt-36 pb-20 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
            Graphic &amp; Brand Craft
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
            Designs
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#8C8C94] sm:text-lg">
            Brand identities, UI/UX explorations, editorial posters, and visual
            systems crafted with clarity and restraint.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F3EF] py-20 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <DesignsGalleryClient designs={designs} />
        </div>
      </section>

      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
