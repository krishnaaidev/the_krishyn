"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";
import type { Project, ProjectCategory, ProjectType } from "@/types";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Development",
  "AI",
  "Design",
  "Photography",
  "Film",
];

const TYPES: ("All Types" | ProjectType)[] = [
  "All Types",
  "Completed",
  "Client",
  "Personal",
  "Experimental",
  "In Progress",
  "Sample Demo",
];

export function WorkGridClient({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [projectType, setProjectType] = useState<"All Types" | ProjectType>(
    "All Types"
  );

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (!p.published) return false;
      if (category !== "All" && p.category !== category) return false;
      if (projectType !== "All Types" && p.projectType !== projectType)
        return false;
      return true;
    });
  }, [projects, category, projectType]);

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 border-b border-[#0B0B0D]/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                category === c
                  ? "bg-[#0B0B0D] text-[#C5F467]"
                  : "bg-white text-[#0B0B0D]/75 border border-[#0B0B0D]/10 hover:border-[#0B0B0D]"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="project-type-filter" className="text-xs font-semibold uppercase tracking-wider text-[#8C8C94]">
            Type
          </label>
          <select
            id="project-type-filter"
            value={projectType}
            onChange={(e) =>
              setProjectType(e.target.value as "All Types" | ProjectType)
            }
            className="rounded-full border border-[#0B0B0D]/15 bg-white px-4 py-2 text-xs font-medium text-[#0B0B0D] focus:outline-none focus:ring-2 focus:ring-[#C5F467]"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#0B0B0D]/10 bg-white p-14 text-center">
          <p className="font-display text-xl font-semibold text-[#0B0B0D]">
            No matching projects found.
          </p>
          <p className="mt-2 text-sm text-[#8C8C94]">
            Try clearing one of the filters to explore all studio work.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((project) => (
            <article key={project.id} className="group flex flex-col">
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
                  <Badge variant="dark" className="bg-[#0B0B0D]/85 text-[#F5F3EF]">
                    {project.category}
                  </Badge>
                  <Badge
                    variant={project.isDemo ? "lime" : "default"}
                    className="bg-[#0B0B0D]/90 text-[#C5F467]"
                  >
                    {project.projectType}
                  </Badge>
                </div>
              </Link>

              <div className="mt-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#8C8C94]">
                  <span>{project.year}</span>
                  <span>&bull;</span>
                  <span className="truncate">{project.technologies.slice(0, 2).join(" / ")}</span>
                </div>
                <h2 className="font-display text-lg font-bold text-[#0B0B0D] leading-snug">
                  <Link href={`/work/${project.slug}`} className="hover:underline">
                    {project.title}
                  </Link>
                </h2>
                <p className="text-xs leading-relaxed text-[#0B0B0D]/75 line-clamp-2">
                  {project.shortDescription}
                </p>
                <div className="pt-1.5">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D] hover:underline"
                  >
                    View Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
