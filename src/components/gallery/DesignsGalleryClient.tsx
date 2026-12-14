"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { DesignCategory, DesignItem } from "@/types";

const DESIGN_CATEGORIES: ("All" | DesignCategory)[] = [
  "All",
  "Brand Identity",
  "UI/UX",
  "Posters",
  "Social & Print",
  "Motion & 3D",
];

export function DesignsGalleryClient({ designs }: { designs: DesignItem[] }) {
  const [category, setCategory] = useState<"All" | DesignCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const published = designs.filter((d) => d.published);
    if (category === "All") return published;
    return published.filter((d) => d.category === category);
  }, [designs, category]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      if (e.key === "ArrowLeft")
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filtered.length) % filtered.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filtered.length]);

  const activeDesign =
    selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Design categories">
        {DESIGN_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            onClick={() => {
              setCategory(cat);
              setSelectedIndex(null);
            }}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
              category === cat
                ? "bg-[#0B0B0D] text-[#C5F467]"
                : "border border-[#0B0B0D]/15 bg-white text-[#0B0B0D]/75 hover:border-[#0B0B0D]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#0B0B0D]/10 bg-white p-14 text-center">
          <p className="font-display text-xl font-semibold text-[#0B0B0D]">
            No designs published in {category} yet.
          </p>
          <p className="mt-2 text-sm text-[#8C8C94]">
            Upload your brand identity, UI/UX, or poster work from /admin/designs.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0B0D]/10 bg-white text-left cursor-pointer"
              aria-label={`Inspect ${item.title}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171719]">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 rounded-full bg-[#0B0B0D]/75 p-2 text-[#F5F3EF] opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </div>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#8C8C94]">
                  <span className="font-semibold uppercase tracking-wider text-[#0B0B0D]">
                    {item.category}
                  </span>
                  {item.year && <span>{item.year}</span>}
                </div>
                <h2 className="font-display text-lg font-bold text-[#0B0B0D]">
                  {item.title}
                </h2>
                {item.description && (
                  <p className="text-sm text-[#0B0B0D]/75 line-clamp-2">
                    {item.description}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {activeDesign && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDesign.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0B0D]/95 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(null);
            }}
            aria-label="Close lightbox"
            className="fixed top-5 right-5 z-[110] inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#171719] px-3.5 py-2.5 text-xs font-semibold text-[#F5F3EF] shadow-xl hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer"
          >
            <X className="h-4 w-4" />
            <span>Close</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (selectedIndex - 1 + filtered.length) % filtered.length
              );
            }}
            aria-label="Previous design"
            className="fixed left-4 top-1/2 z-[110] -translate-y-1/2 rounded-full border border-white/20 bg-[#171719] p-3 text-[#F5F3EF] hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex max-w-5xl flex-col items-center"
          >
            <div className="relative h-[65vh] w-[85vw] max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#171719]">
              <Image
                src={activeDesign.imageUrl}
                alt={activeDesign.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="mt-5 max-w-2xl text-center space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C5F467]">
                {activeDesign.category} {activeDesign.client ? `• ${activeDesign.client}` : ""}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#F5F3EF]">
                {activeDesign.title}
              </h3>
              {activeDesign.description && (
                <p className="text-sm text-[#8C8C94]">
                  {activeDesign.description}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % filtered.length);
            }}
            aria-label="Next design"
            className="fixed right-4 top-1/2 z-[110] -translate-y-1/2 rounded-full border border-white/20 bg-[#171719] p-3 text-[#F5F3EF] hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
