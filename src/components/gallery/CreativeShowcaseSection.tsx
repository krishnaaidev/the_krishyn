"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import type { DesignItem, PhotoItem, FilmItem } from "@/types";

interface ShowcaseItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  caption: string;
  kind: "Photography" | "Cinematic Frame" | "Design & Lab";
}

interface CreativeShowcaseSectionProps {
  photos: PhotoItem[];
  films: FilmItem[];
  designs?: DesignItem[];
}

export function CreativeShowcaseSection({
  photos,
  films,
  designs = [],
}: CreativeShowcaseSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items: ShowcaseItem[] = [
    ...photos.slice(0, 4).map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      imageUrl: p.imageUrl,
      caption: p.caption,
      kind: "Photography" as const,
    })),
    ...films.slice(0, 2).map((f) => ({
      id: f.id,
      title: f.title,
      category: f.category,
      imageUrl: f.thumbnail,
      caption: f.description,
      kind: "Cinematic Frame" as const,
    })),
    ...designs.slice(0, 3).map((d) => ({
      id: d.id,
      title: d.title,
      category: d.category,
      imageUrl: d.imageUrl,
      caption: d.description,
      kind: "Design & Lab" as const,
    })),
  ];

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      if (e.key === "ArrowLeft")
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, items.length]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section className="bg-[#0B0B0D]/80 py-24 text-[#F5F3EF] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
                Creative Showcase
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Stills, Frames &amp; Experiments
              </h2>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <Link
                href="/photography"
                className="inline-flex items-center gap-1.5 text-[#F5F3EF] hover:text-[#C5F467]"
              >
                Photography
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/films"
                className="inline-flex items-center gap-1.5 text-[#F5F3EF] hover:text-[#C5F467]"
              >
                Films
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/playground"
                className="inline-flex items-center gap-1.5 text-[#C5F467] hover:underline"
              >
                Playground
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>

        {items.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-white/10 bg-[#171719] p-12 text-center">
            <p className="font-display text-lg font-medium text-[#F5F3EF]">
              No showcase media published yet.
            </p>
            <p className="mt-2 text-sm text-[#8C8C94]">
              Upload photography, films, or designs from your Admin Dashboard to
              feature them here.
            </p>
          </div>
        ) : (
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#171719] text-left cursor-pointer"
                aria-label={`Open ${item.title} in lightbox`}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/90 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <div className="absolute top-4 right-4 rounded-full bg-[#0B0B0D]/70 p-2 text-[#F5F3EF] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] font-medium uppercase tracking-widest text-[#C5F467]">
                    {item.kind} &bull; {item.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F3EF]">
                    {item.title}
                  </h3>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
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
            className="fixed top-5 right-5 z-[110] inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#171719] px-3.5 py-2.5 text-xs font-semibold text-[#F5F3EF] shadow-xl transition-colors hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer"
          >
            <X className="h-4 w-4" />
            <span>Close</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (selectedIndex - 1 + items.length) % items.length
              );
            }}
            aria-label="Previous item"
            className="fixed left-4 top-1/2 z-[110] -translate-y-1/2 rounded-full border border-white/20 bg-[#171719] p-3 text-[#F5F3EF] transition-colors hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex max-w-5xl flex-col items-center"
          >
            <div className="relative h-[60vh] w-[85vw] max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#171719]">
              <Image
                src={activeItem.imageUrl}
                alt={activeItem.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="mt-5 max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C5F467]">
                {activeItem.kind} &bull; {activeItem.category}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F3EF]">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm text-[#8C8C94]">{activeItem.caption}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % items.length);
            }}
            aria-label="Next item"
            className="fixed right-4 top-1/2 z-[110] -translate-y-1/2 rounded-full border border-white/20 bg-[#171719] p-3 text-[#F5F3EF] transition-colors hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
