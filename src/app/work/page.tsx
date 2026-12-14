import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { WorkGridClient } from "@/components/projects/WorkGridClient";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import {
  getPublishedProjects,
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected digital products, AI solutions, brand identities, photography series, and film case studies by The Krishyn.",
};

export default async function WorkPage() {
  const [settings, services, projects] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getPublishedProjects(),
  ]);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-[#0B0B0D] pt-36 pb-20 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
            Portfolio &amp; Case Studies
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
            Selected Work
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#8C8C94] sm:text-lg">
            Explore projects across engineering, artificial intelligence, brand
            design, photography, and film. Sample concepts are clearly labelled
            and can be replaced anytime from the Admin Dashboard.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F3EF] py-20 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <WorkGridClient projects={projects} />
        </div>
      </section>

      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
