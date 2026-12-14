import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { FilmsShowcaseClient } from "@/components/gallery/FilmsShowcaseClient";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import {
  getPublishedFilms,
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Films & Videography",
  description:
    "Cinematography, short-form reels, editing, and color-grading showcases by The Krishyn.",
};

export default async function FilmsPage() {
  const [settings, services, films] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getPublishedFilms(),
  ]);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-[#0B0B0D] pt-36 pb-24 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
              Motion &amp; Cinema
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Films &amp; Videography
            </h1>
            <p className="max-w-2xl text-base text-[#8C8C94] sm:text-lg">
              Narrative cinematography, short-form reels, and editorial color
              grading. Playback is user-initiated with full-screen support.
            </p>
          </div>

          <FilmsShowcaseClient films={films} />
        </div>
      </section>

      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
