"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { HomepageContent } from "@/types";
import { DEFAULT_SITE_SETTINGS } from "@/config/site";

const HeroOrb = dynamic(
  () => import("@/components/three/HeroOrb").then((m) => m.HeroOrb),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-64 w-64 rounded-full border border-[#C5F467]/20 bg-[#171719]/60" />
      </div>
    ),
  }
);

interface HeroSectionProps {
  content?: HomepageContent;
}

export function HeroSection({
  content = DEFAULT_SITE_SETTINGS.homepageContent,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-[#0B0B0D]/75 pt-24 pb-16 text-[#F5F3EF]">
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px]"
      />

      {/* 3D Interactive Canvas positioned cleanly on the right / behind on mobile */}
      <div className="pointer-events-auto absolute inset-y-0 right-0 w-full opacity-45 lg:w-[52%] lg:opacity-95">
        <HeroOrb />
      </div>

      {/* Gradient scrim for text legibility on mobile */}
      <div
        aria-hidden="true"
        className="hero-scrim pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/85 to-transparent lg:via-[#0B0B0D]/60"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl space-y-7">
          <motion.div {...fadeUp(0.05)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C5F467]/30 bg-[#C5F467]/10 px-3.5 py-1.5 text-xs font-medium tracking-[0.18em] text-[#C5F467] uppercase">
              Digital Creative Studio
            </span>
          </motion.div>

          <motion.div {...fadeUp(0.15)} className="space-y-3">
            <h1 className="font-display text-5xl font-bold tracking-tight text-[#F5F3EF] sm:text-7xl lg:text-[5.25rem] lg:leading-[0.95]">
              {content.heroTitle === "THE KRISHYN."
                ? "THE KRISHYN"
                : content.heroTitle}
            </h1>
            <p className="font-serif italic text-2xl text-[#C5F467] sm:text-3xl">
              {content.heroTagline}
            </p>
          </motion.div>

          <motion.p
            {...fadeUp(0.25)}
            className="max-w-xl text-base leading-relaxed text-[#8C8C94] sm:text-lg"
          >
            &ldquo;{content.heroSubtitle}&rdquo;
          </motion.p>

          <motion.div
            {...fadeUp(0.35)}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full bg-[#C5F467] px-7 py-3.5 text-sm font-semibold text-[#0B0B0D] transition-all hover:bg-[#d4fa82]"
            >
              Explore Our Work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#171719]/80 px-7 py-3.5 text-sm font-medium text-[#F5F3EF] transition-all hover:border-[#C5F467] hover:text-[#C5F467]"
            >
              Start a Project
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <a
          href="#introduction"
          aria-label="Scroll to introduction"
          className="flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#8C8C94] transition-colors hover:text-[#C5F467]"
        >
          <span>Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
