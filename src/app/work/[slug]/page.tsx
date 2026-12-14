import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink, Code2 } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Badge } from "@/components/ui/Badge";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import {
  getProjectBySlug,
  getPublishedProjects,
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      images: [{ url: project.coverImage }],
    },
  };
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0B0D]" />}>
      <ProjectCaseStudyContent params={params} />
    </Suspense>
  );
}

async function ProjectCaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, services, project, allProjects] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getProjectBySlug(slug),
    getPublishedProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const related = allProjects
    .filter((p) => p.id !== project.id && p.published)
    .slice(0, 2);

  return (
    <SiteShell settings={settings} services={services}>
      {/* Hero */}
      <section className="bg-[#0B0B0D] pt-36 pb-16 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8C8C94] transition-colors hover:text-[#C5F467]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Work
          </Link>

          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="lime">{project.category}</Badge>
              <Badge variant="default">{project.projectType}</Badge>
              <span className="text-xs font-medium text-[#8C8C94]">
                {project.year}
              </span>
            </div>

            <h1 className="max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
              {project.title}
            </h1>

            <p className="max-w-3xl text-lg leading-relaxed text-[#8C8C94]">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5F467] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
                >
                  Live Project
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5F3EF] hover:border-[#C5F467] hover:text-[#C5F467]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Source Code
                </a>
              )}
            </div>
          </div>

          <div className="mt-12 relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#171719]">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="bg-[#F5F3EF] py-20 text-[#0B0B0D]">
        <div className="mx-auto max-w-5xl px-6 lg:px-8 space-y-16">
          {/* Overview */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <h2 className="md:col-span-4 font-display text-xl font-bold">
              Project Overview
            </h2>
            <p className="md:col-span-8 text-base leading-relaxed text-[#0B0B0D]/80">
              {project.description}
            </p>
          </div>

          {project.problemStatement && (
            <div className="grid grid-cols-1 gap-8 border-t border-[#0B0B0D]/10 pt-12 md:grid-cols-12">
              <h2 className="md:col-span-4 font-display text-xl font-bold">
                Problem Statement
              </h2>
              <p className="md:col-span-8 text-base leading-relaxed text-[#0B0B0D]/80">
                {project.problemStatement}
              </p>
            </div>
          )}

          {project.objectives && project.objectives.length > 0 && (
            <div className="grid grid-cols-1 gap-8 border-t border-[#0B0B0D]/10 pt-12 md:grid-cols-12">
              <h2 className="md:col-span-4 font-display text-xl font-bold">
                Objectives
              </h2>
              <ul className="md:col-span-8 space-y-3 text-base text-[#0B0B0D]/80 list-disc pl-5">
                {project.objectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </div>
          )}

          {project.creativeApproach && (
            <div className="grid grid-cols-1 gap-8 border-t border-[#0B0B0D]/10 pt-12 md:grid-cols-12">
              <h2 className="md:col-span-4 font-display text-xl font-bold">
                Creative Approach
              </h2>
              <p className="md:col-span-8 text-base leading-relaxed text-[#0B0B0D]/80">
                {project.creativeApproach}
              </p>
            </div>
          )}

          {project.process && (
            <div className="grid grid-cols-1 gap-8 border-t border-[#0B0B0D]/10 pt-12 md:grid-cols-12">
              <h2 className="md:col-span-4 font-display text-xl font-bold">
                Process &amp; Execution
              </h2>
              <p className="md:col-span-8 text-base leading-relaxed text-[#0B0B0D]/80">
                {project.process}
              </p>
            </div>
          )}

          {/* Tech Stack */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#0B0B0D]/10 pt-12 md:grid-cols-12">
            <h2 className="md:col-span-4 font-display text-xl font-bold">
              Technology Stack
            </h2>
            <div className="md:col-span-8 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#0B0B0D]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#0B0B0D]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Gallery */}
          {project.gallery.length > 0 && (
            <div className="space-y-6 border-t border-[#0B0B0D]/10 pt-12">
              <h2 className="font-display text-2xl font-bold">
                Visual Gallery
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.gallery.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#0B0B0D]/10 bg-[#171719]"
                  >
                    <Image
                      src={imgUrl}
                      alt={`${project.title} visual ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.outcome && (() => {
            const metricPairs = project.outcome
              .split("•")
              .map((part) => part.trim())
              .filter((part) => part.includes(":"))
              .map((part) => {
                const idx = part.indexOf(":");
                return {
                  label: part.slice(0, idx).trim(),
                  value: part.slice(idx + 1).trim().replace(/\.$/, ""),
                };
              });

            return (
              <div className="rounded-3xl border border-[#0B0B0D]/10 bg-white p-8 sm:p-10 space-y-6">
                <h2 className="font-display text-xl font-bold">
                  Outcome &amp; Impact
                </h2>
                {metricPairs.length >= 2 ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {metricPairs.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-[#0B0B0D]/10 bg-[#F5F3EF] p-5"
                      >
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#8C8C94]">
                          {m.label}
                        </p>
                        <p className="mt-2 font-display text-2xl font-bold text-[#0B0B0D]">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-base leading-relaxed text-[#0B0B0D]/80">
                    {project.outcome}
                  </p>
                )}
              </div>
            );
          })()}
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="bg-[#FFFFFF] py-20 text-[#0B0B0D] border-t border-[#0B0B0D]/10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold">
              Related Case Studies
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/work/${item.slug}`}
                  className="group block rounded-2xl border border-[#0B0B0D]/10 bg-[#F5F3EF] p-5 transition-all hover:border-[#0B0B0D]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#171719]">
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-medium text-[#8C8C94]">
                        {item.category} &bull; {item.year}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold">
                        {item.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#0B0B0D]" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
