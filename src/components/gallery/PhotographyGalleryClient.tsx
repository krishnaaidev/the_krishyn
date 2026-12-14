"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2, Camera } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { PhotoCategory, PhotoItem } from "@/types";

const PHOTO_CATEGORIES: ("All" | PhotoCategory)[] = [
  "All",
  "Portraits",
  "Street",
  "Nature",
  "Travel",
  "Lifestyle",
  "Events",
];

export function PhotographyGalleryClient({
  photos,
}: {
  photos: PhotoItem[];
}) {
  const [category, setCategory] = useState<"All" | PhotoCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const published = photos.filter((p) => p.published);
    if (category === "All") return published;
    return published.filter((p) => p.category === category);
  }, [photos, category]);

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

  const activePhoto =
    selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Photography categories">
        {PHOTO_CATEGORIES.map((cat) => (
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
                ? "bg-[#C5F467] text-[#0B0B0D]"
                : "border border-white/15 bg-[#171719] text-[#F5F3EF]/80 hover:border-[#C5F467]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#171719] p-14 text-center">
          <p className="font-display text-lg font-medium text-[#F5F3EF]">
            No photographs in {category} yet.
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filtered.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-[#171719] text-left cursor-pointer"
              aria-label={`View ${photo.title} in lightbox`}
            >
              <div
                className={cn(
                  "relative w-full overflow-hidden",
                  idx % 3 === 0
                    ? "aspect-[4/5]"
                    : idx % 3 === 1
                    ? "aspect-[4/3]"
                    : "aspect-square"
                )}
              >
                <Image
                  src={photo.thumbnailUrl || photo.imageUrl}
                  alt={photo.caption || photo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/90 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-95" />
                <div className="absolute top-3 right-3 rounded-full bg-[#0B0B0D]/75 p-2 text-[#F5F3EF] opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#C5F467]">
                    {photo.category}
                  </span>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#F5F3EF]">
                    {photo.title}
                  </h2>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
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
            aria-label="Previous photograph"
            className="fixed left-4 top-1/2 z-[110] -translate-y-1/2 rounded-full border border-white/20 bg-[#171719] p-3 text-[#F5F3EF] hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex max-w-5xl flex-col items-center"
          >
            <div className="relative h-[62vh] w-[85vw] max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#171719]">
              <Image
                src={activePhoto.imageUrl}
                alt={activePhoto.caption || activePhoto.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-5 max-w-2xl text-center space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C5F467]">
                {activePhoto.category} &bull; {selectedIndex + 1} / {filtered.length}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#F5F3EF]">
                {activePhoto.title}
              </h3>
              {activePhoto.caption && (
                <p className="text-sm text-[#8C8C94]">{activePhoto.caption}</p>
              )}
              {(activePhoto.camera || activePhoto.lens || activePhoto.location) && (
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs text-[#8C8C94]">
                  {activePhoto.camera && (
                    <span className="inline-flex items-center gap-1.5">
                      <Camera className="h-3.5 w-3.5 text-[#C5F467]" />
                      {activePhoto.camera}
                    </span>
                  )}
                  {activePhoto.lens && <span>{activePhoto.lens}</span>}
                  {activePhoto.location && <span>{activePhoto.location}</span>}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % filtered.length);
            }}
            aria-label="Next photograph"
            className="fixed right-4 top-1/2 z-[110] -translate-y-1/2 rounded-full border border-white/20 bg-[#171719] p-3 text-[#F5F3EF] hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
