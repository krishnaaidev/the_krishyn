import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSection } from "@/components/hero/HeroSection";
import { ServicesSection } from "@/components/services/ServicesSection";
import { SelectedWorkSection } from "@/components/projects/SelectedWorkSection";
import { CreativeShowcaseSection } from "@/components/gallery/CreativeShowcaseSection";
import { FounderSection } from "@/components/home/FounderSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import { Reveal } from "@/components/animations/Reveal";
import {
  getPublishedDesigns,
  getPublishedFilms,
  getPublishedPhotos,
  getPublishedProjects,
  getPublishedServices,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export default async function HomePage() {
  const [
    settings,
    services,
    projects,
    photos,
    films,
    designs,
    testimonials,
  ] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getPublishedProjects(),
    getPublishedPhotos(),
    getPublishedFilms(),
    getPublishedDesigns(),
    getPublishedTestimonials(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: settings.agencyName,
        url: settings.SEOSettings.canonicalUrl,
        description: settings.SEOSettings.siteDescription,
        email: settings.contactEmail,
        founder: {
          "@type": "Person",
          name: settings.founderInformation.name,
          jobTitle: settings.founderInformation.role,
        },
        sameAs: [
          settings.socialLinks.instagram,
          settings.socialLinks.youtube,
          settings.socialLinks.linkedin,
          settings.socialLinks.github,
        ].filter(Boolean),
      },
    ],
  };

  return (
    <SiteShell settings={settings} services={services}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* B. Hero — 3D Interactive Experience */}
      <HeroSection content={settings.homepageContent} />

      {/* C. Introduction (Light Editorial Ivory) */}
      <section
        id="introduction"
        className="bg-[#F5F3EF]/90 py-24 text-[#0B0B0D] backdrop-blur-[2px] lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B0B0D]/60">
                  The Studio
                </p>
                <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.05]">
                  {settings.homepageContent.introHeading}
                </h2>
              </div>
              <div className="lg:col-span-5 space-y-6">
                <p className="text-base leading-relaxed text-[#0B0B0D]/80 sm:text-lg">
                  {settings.homepageContent.introBody}
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0B0B0D]/20 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D] transition-all hover:bg-[#0B0B0D] hover:text-[#F5F3EF]"
                >
                  About Us
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* D. Services (Dark) */}
      <ServicesSection services={services} />

      {/* E. Selected Work (Light) */}
      <SelectedWorkSection projects={projects} />

      {/* F. Creative Showcase (Dark) */}
      <CreativeShowcaseSection photos={photos} films={films} designs={designs} />

      {/* G. Founder Introduction (Light Ivory) */}
      <FounderSection
        founder={settings.founderInformation}
        socialLinks={settings.socialLinks}
      />

      {/* Testimonials (Dark - shown when published in /admin/testimonials) */}
      <TestimonialsSection testimonials={testimonials} />

      {/* H. Contact CTA (Dark Charcoal) */}
      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
