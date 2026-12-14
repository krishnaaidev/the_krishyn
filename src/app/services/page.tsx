import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Reveal } from "@/components/animations/Reveal";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import {
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore The Krishyn's multidisciplinary capabilities: Web & App Development, AI Solutions, Brand Design, Photography, Videography, and Post-Production.",
};

export default async function ServicesPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
  ]);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-[#0B0B0D] pt-36 pb-20 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
              Services
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Six disciplines united under one creative direction.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-[#8C8C94]">
              Every engagement combines technical depth with visual restraint—tailored
              to products, founders, and brands building for what comes next.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F5F3EF] py-20 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-10">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.04}>
              <article className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#0B0B0D]/10 bg-white lg:grid-cols-12">
                <div className="relative aspect-[16/10] lg:col-span-5 lg:aspect-auto">
                  <Image
                    src={service.coverImage}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-8 lg:col-span-7 lg:p-12">
                  <div className="space-y-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C8C94]">
                      0{index + 1} / Capability
                    </span>
                    <h2 className="font-display text-3xl font-bold">
                      {service.title}
                    </h2>
                    <p className="font-serif italic text-lg text-[#0B0B0D]/75">
                      {service.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-[#0B0B0D]/80 sm:text-base">
                      {service.longDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {service.features.map((f) => (
                        <span
                          key={f}
                          className="rounded-full bg-[#F5F3EF] px-3 py-1 text-xs font-medium text-[#0B0B0D]"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#0B0B0D]/10 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0D] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5F3EF] transition-colors hover:bg-[#171719]"
                    >
                      Explore {service.title}
                      <ArrowUpRight className="h-4 w-4 text-[#C5F467]" />
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="text-xs font-semibold uppercase tracking-wider text-[#0B0B0D] hover:underline"
                    >
                      Request a quote
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
