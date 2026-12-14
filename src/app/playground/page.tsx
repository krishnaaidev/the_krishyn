import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PlaygroundClient } from "@/components/playground/PlaygroundClient";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import {
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Interactive AI experiments, generative visuals, kinetic typography, and creative coding by The Krishyn.",
};

export default async function PlaygroundPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
  ]);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-[#0B0B0D] pt-36 pb-24 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <span className="inline-flex rounded-full border border-[#C5F467]/30 bg-[#C5F467]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5F467]">
              Lab &amp; Experiments
            </span>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Creative Playground
            </h1>
            <p className="max-w-2xl text-base text-[#8C8C94] sm:text-lg">
              A sandbox for AI prototypes, generative graphics, interactive web
              physics, and typographic studies.
            </p>
          </div>

          <PlaygroundClient />
        </div>
      </section>

      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
