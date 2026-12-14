"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { Play, X, Clock, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { FilmCategory, FilmItem } from "@/types";

const FILM_CATEGORIES: ("All" | FilmCategory)[] = [
  "All",
  "Cinematography",
  "Reels & Short-Form",
  "Editing & Color",
  "Commercial",
  "Experimental",
];

function getEmbedUrl(url: string): { type: "iframe" | "video"; src: string } {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.toLowerCase();

    if (host.includes("youtube.com") || host.includes("youtu.be")) {
      let id: string | null = null;
      if (host.includes("youtu.be")) {
        id = parsed.pathname.split("/").filter(Boolean)[0] || null;
      } else if (parsed.pathname.startsWith("/shorts/")) {
        id = parsed.pathname.split("/")[2] || null;
      } else if (parsed.pathname.startsWith("/embed/")) {
        id = parsed.pathname.split("/")[2] || null;
      } else if (parsed.pathname.startsWith("/live/")) {
        id = parsed.pathname.split("/")[2] || null;
      } else {
        id = parsed.searchParams.get("v");
      }
      if (id) {
        return {
          type: "iframe",
          src: `https://www.youtube.com/embed/${id}?rel=0`,
        };
      }
    }

    if (host.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      if (id) {
        return {
          type: "iframe",
          src: `https://player.vimeo.com/video/${id}`,
        };
      }
    }

    if (host.includes("drive.google.com")) {
      const match = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      const id = match?.[1] || parsed.searchParams.get("id");
      if (id) {
        return {
          type: "iframe",
          src: `https://drive.google.com/file/d/${id}/preview`,
        };
      }
    }

    if (host.includes("instagram.com")) {
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (parts.length >= 2 && (parts[0] === "reel" || parts[0] === "p")) {
        return {
          type: "iframe",
          src: `https://www.instagram.com/${parts[0]}/${parts[1]}/embed/`,
        };
      }
    }
  } catch {
    // Fallback to direct video tag
  }
  return { type: "video", src: url };
}

type VideoOrientation = "landscape" | "portrait" | "square";

function detectInitialOrientation(film: FilmItem): VideoOrientation {
  const url = film.videoUrl.toLowerCase();
  const text = `${film.title} ${film.description}`.toLowerCase();

  if (
    url.includes("/shorts/") ||
    url.includes("instagram.com/reel/") ||
    film.category === "Reels & Short-Form" ||
    text.includes("9:16") ||
    text.includes("vertical") ||
    text.includes("reel")
  ) {
    return "portrait";
  }
  if (text.includes("1:1") || text.includes("square")) {
    return "square";
  }
  return "landscape";
}

export function FilmsShowcaseClient({ films }: { films: FilmItem[] }) {
  const [category, setCategory] = useState<"All" | FilmCategory>("All");
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);
  const [detectedOrientation, setDetectedOrientation] =
    useState<VideoOrientation | null>(null);

  const openFilm = (film: FilmItem) => {
    setDetectedOrientation(null);
    setActiveFilm(film);
  };

  const published = useMemo(() => films.filter((f) => f.published), [films]);

  const featuredFilm = useMemo(
    () => published.find((f) => f.featured) ?? published[0] ?? null,
    [published]
  );

  const filtered = useMemo(() => {
    if (category === "All") return published;
    return published.filter((f) => f.category === category);
  }, [published, category]);

  useEffect(() => {
    if (!activeFilm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveFilm(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeFilm]);

  return (
    <div className="space-y-16">
      {/* Featured Film */}
      {featuredFilm && (
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#171719]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => openFilm(featuredFilm)}
              className="group relative aspect-[16/9] w-full overflow-hidden bg-[#0B0B0D] lg:col-span-7 cursor-pointer"
              aria-label={`Play ${featuredFilm.title}`}
            >
              <Image
                src={featuredFilm.thumbnail}
                alt={featuredFilm.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#0B0B0D]/35 transition-colors group-hover:bg-[#0B0B0D]/20">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C5F467] text-[#0B0B0D] shadow-lg transition-transform group-hover:scale-110">
                  <Play className="h-6 w-6 fill-current ml-0.5" />
                </span>
              </div>
            </button>

            <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-10">
              <div className="space-y-4">
                <span className="inline-flex rounded-full border border-[#C5F467]/30 bg-[#C5F467]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#C5F467]">
                  Featured Film &bull; {featuredFilm.category}
                </span>
                <h2 className="font-display text-3xl font-bold text-[#F5F3EF]">
                  {featuredFilm.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#8C8C94]">
                  {featuredFilm.description}
                </p>
              </div>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <div className="flex flex-wrap gap-4 text-xs text-[#8C8C94]">
                  {featuredFilm.duration && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#C5F467]" />
                      {featuredFilm.duration}
                    </span>
                  )}
                  {featuredFilm.year && <span>{featuredFilm.year}</span>}
                  {featuredFilm.role && <span>{featuredFilm.role}</span>}
                </div>

                <button
                  type="button"
                  onClick={() => openFilm(featuredFilm)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5F467] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D] cursor-pointer hover:bg-[#d4fa82]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch Film
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Film categories">
        {FILM_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            onClick={() => setCategory(cat)}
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

      {/* Video Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#171719] p-14 text-center">
          <p className="font-display text-lg font-medium text-[#F5F3EF]">
            No films in {category} yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((film) => (
            <article
              key={film.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171719]"
            >
              <button
                type="button"
                onClick={() => openFilm(film)}
                className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0B0D] cursor-pointer"
                aria-label={`Play ${film.title}`}
              >
                <Image
                  src={film.thumbnail}
                  alt={film.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#0B0B0D]/30 transition-colors group-hover:bg-[#0B0B0D]/15">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C5F467] text-[#0B0B0D]">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>
                </div>
                {film.duration && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-[#0B0B0D]/85 px-2.5 py-1 text-[11px] font-medium text-[#F5F3EF]">
                    {film.duration}
                  </span>
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between p-6 space-y-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#C5F467]">
                    {film.category}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F3EF]">
                    {film.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8C8C94]">
                    {film.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-[#8C8C94]">
                  <span>{film.role || "Film Production"}</span>
                  <button
                    type="button"
                    onClick={() => openFilm(film)}
                    className="font-semibold text-[#C5F467] hover:underline cursor-pointer"
                  >
                    Play
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Fullscreen Video Modal */}
      {activeFilm && (() => {
        const orientation =
          detectedOrientation ?? detectInitialOrientation(activeFilm);
        const embed = getEmbedUrl(activeFilm.videoUrl);

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeFilm.title}
            onClick={() => setActiveFilm(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0B0D]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveFilm(null);
              }}
              aria-label="Close video player"
              className="fixed top-5 right-5 z-[110] inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#171719] px-3.5 py-2.5 text-xs font-semibold text-[#F5F3EF] shadow-xl hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer"
            >
              <X className="h-4 w-4" />
              <span>Close</span>
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className={cn(
                "flex flex-col items-center space-y-4",
                orientation === "landscape" ? "w-full max-w-5xl" : "w-auto max-w-[92vw]"
              )}
            >
              <div
                className={cn(
                  "relative overflow-hidden rounded-2xl border border-white/10 bg-black",
                  orientation === "portrait"
                    ? "aspect-[9/16] h-[78vh] w-auto max-w-[90vw]"
                    : orientation === "square"
                    ? "aspect-square h-[75vh] w-auto max-w-[90vw]"
                    : "aspect-video w-full max-h-[78vh]"
                )}
              >
                {embed.type === "iframe" ? (
                  <iframe
                    src={embed.src}
                    title={activeFilm.title}
                    className="h-full w-full"
                    allow="fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={embed.src}
                    controls
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      const { videoWidth, videoHeight } = e.currentTarget;
                      if (videoWidth && videoHeight) {
                        const ratio = videoWidth / videoHeight;
                        if (ratio < 0.85) setDetectedOrientation("portrait");
                        else if (ratio <= 1.15) setDetectedOrientation("square");
                        else setDetectedOrientation("landscape");
                      }
                    }}
                    className="h-full w-full object-contain"
                  />
                )}
              </div>

              <div className="flex w-full flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F5F3EF]">
                    {activeFilm.title}
                  </h3>
                  <p className="text-sm text-[#8C8C94]">
                    {activeFilm.description}
                  </p>
                </div>
                <a
                  href={activeFilm.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5F467] hover:underline"
                >
                  Open source
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
