import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import {
  getPublishedServices,
  getServiceBySlug,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export async function generateStaticParams() {
  const services = await getPublishedServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0B0D]" />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, services, service] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getServiceBySlug(slug),
  ]);

  if (!service) {
    notFound();
  }

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-[#0B0B0D] pt-36 pb-20 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8C8C94] transition-colors hover:text-[#C5F467]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
                {service.title}
              </h1>
              <p className="font-serif italic text-2xl text-[#C5F467]">
                {service.tagline}
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-[#8C8C94] sm:text-lg">
                {service.longDescription}
              </p>
              <div className="pt-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5F467] px-7 py-3.5 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#d4fa82]"
                >
                  Start a {service.title} Project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#171719]">
                <Image
                  src={service.coverImage}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3EF] py-24 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#0B0B0D]/10 bg-white p-8 sm:p-10">
              <h2 className="font-display text-2xl font-bold">
                What&apos;s Included
              </h2>
              <ul className="mt-6 space-y-4">
                {service.features.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0B0B0D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#0B0B0D]/10 bg-white p-8 sm:p-10">
              <h2 className="font-display text-2xl font-bold">
                Key Deliverables
              </h2>
              <ul className="mt-6 space-y-4">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0B0B0D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold">Our Process</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {service.processSteps.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-[#0B0B0D]/10 bg-white p-6"
                >
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8C8C94]">
                    Step 0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B0B0D]/75">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
