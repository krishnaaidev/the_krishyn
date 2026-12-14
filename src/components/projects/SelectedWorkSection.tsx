"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";
import type { Project, ProjectCategory } from "@/types";

const FILTER_OPTIONS: ("All" | ProjectCategory)[] = [
  "All",
  "Development",
  "AI",
  "Design",
  "Photography",
  "Film",
];

interface SelectedWorkSectionProps {
  projects: Project[];
}

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>(
    "All"
  );

  const filteredProjects = useMemo(() => {
    const published = projects.filter((p) => p.published);
    if (activeFilter === "All") return published.slice(0, 8);
    return published.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  return (
    <section className="bg-[#FFFFFF]/90 py-24 text-[#0B0B0D] backdrop-blur-[2px] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#0B0B0D]/10 pb-10 lg:flex-row lg:items-end">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B0B0D]/60">
                Selected Work
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Built with Intent
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter selected work">
              {FILTER_OPTIONS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                    activeFilter === filter
                      ? "bg-[#0B0B0D] text-[#C5F467]"
                      : "bg-[#F5F3EF] text-[#0B0B0D]/70 hover:bg-[#0B0B0D]/10 hover:text-[#0B0B0D]"
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#0B0B0D]/10 bg-[#F5F3EF] p-12 text-center">
            <p className="font-display text-lg font-medium text-[#0B0B0D]">
              No projects in {activeFilter} yet.
            </p>
            <p className="mt-2 text-sm text-[#8C8C94]">
              Check back soon or explore another discipline.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.05}>
                <article className="group flex flex-col">
                  <Link
                    href={`/work/${project.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#171719]"
                  >
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <Badge variant="dark" className="bg-[#0B0B0D]/85 text-[#F5F3EF] backdrop-blur-sm">
                        {project.category}
                      </Badge>
                      {project.isDemo && (
                        <Badge variant="lime" className="bg-[#0B0B0D]/90 backdrop-blur-sm">
                          Sample Demo
                        </Badge>
                      )}
                    </div>
                  </Link>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#8C8C94]">
                        <span>{project.year}</span>
                        <span>&bull;</span>
                        <span>{project.projectType}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0B0B0D] leading-snug transition-colors group-hover:text-[#0B0B0D]/70">
                        <Link href={`/work/${project.slug}`}>
                          {project.title}
                        </Link>
                      </h3>
                      <p className="text-xs leading-relaxed text-[#8C8C94] line-clamp-2">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D] transition-colors hover:text-[#0B0B0D]/70"
                    >
                      View case study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-16 flex justify-center">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0D] px-8 py-4 text-sm font-semibold text-[#F5F3EF] transition-all hover:bg-[#171719]"
          >
            View all projects
            <ArrowUpRight className="h-4 w-4 text-[#C5F467]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
