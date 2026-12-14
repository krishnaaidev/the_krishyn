import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Reveal } from "@/components/animations/Reveal";
import {
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Discover the story, philosophy, and multidisciplinary craft behind The Krishyn, founded by Suman Krishna.",
};

const BELIEFS = [
  {
    title: "Technology Should Feel Effortless",
    body: "Complex engineering and artificial intelligence are most powerful when they disappear behind calm, intuitive interfaces.",
  },
  {
    title: "Design Is Direction, Not Decoration",
    body: "Every typographic choice, grid line, and color token exists to clarify meaning and build lasting brand memory.",
  },
  {
    title: "Stories Outlive Trends",
    body: "Whether through a web product, a still photograph, or a cinema frame, emotional truth is what makes work memorable.",
  },
];

const APPROACH_STEPS = [
  {
    step: "01",
    title: "Listen & Frame",
    detail: "We begin by understanding the core problem, audience, and creative ambition before writing a line of code or rolling a camera.",
  },
  {
    step: "02",
    title: "Architect & Direct",
    detail: "Technical architecture and visual art direction happen together, ensuring form and function reinforce each other.",
  },
  {
    step: "03",
    title: "Build & Refine",
    detail: "Iterative engineering, motion tuning, and editorial craft with strict attention to performance and accessibility.",
  },
  {
    step: "04",
    title: "Launch & Evolve",
    detail: "Clean deployment, documentation, and measurable systems designed to grow with your work.",
  },
];

const MILESTONES = [
  {
    phase: "Foundation",
    title: "Engineering & Visual Exploration",
    detail: "Combining full-stack software development with photography, filmmaking, and independent creative experiments.",
  },
  {
    phase: "Evolution",
    title: "AI-Native & 3D Web Craft",
    detail: "Integrating applied machine learning, interactive WebGL, and editorial design systems into unified digital products.",
  },
  {
    phase: "Present",
    title: "THE KRISHYN Studio",
    detail: "Operating as a multidisciplinary creative studio offering end-to-end technology, design, and visual production.",
  },
];

export default async function AboutPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
  ]);
  const founder = settings.founderInformation;

  return (
    <SiteShell settings={settings} services={services}>
      {/* Hero Header */}
      <section className="bg-[#0B0B0D] pt-36 pb-20 text-[#F5F3EF] lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
              About The Studio
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Where code, intelligence, and visual storytelling converge.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#8C8C94]">
              {settings.agencyName} is an independent multidisciplinary digital
              creative studio founded by {founder.name}.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Story (Light Ivory) */}
      <section className="bg-[#F5F3EF] py-24 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B0B0D]/60">
                  Our Story
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold">
                  Beyond Code. Beyond Creativity.
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-6 text-base leading-relaxed text-[#0B0B0D]/80 sm:text-lg">
                <p>
                  Most studios choose a lane: either pure software engineering
                  or pure visual production. The Krishyn was created to bridge
                  both worlds—recognizing that modern brands and digital
                  products require technical rigor and cinematic taste in equal
                  measure.
                </p>
                <p>
                  From building responsive web applications and AI-driven
                  interfaces to directing photography series and editing films,
                  every discipline informs the others. Engineering teaches
                  structure; design teaches clarity; cinema teaches rhythm.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What We Believe (Dark) */}
      <section className="bg-[#0B0B0D] py-24 text-[#F5F3EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
              What We Believe
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
              Core Principles
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BELIEFS.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#171719] p-8">
                  <span className="text-xs font-semibold text-[#C5F467]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#8C8C94]">
                    {b.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach & What We Create (White) */}
      <section className="bg-[#FFFFFF] py-24 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-24">
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B0B0D]/60">
                Our Approach
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
                How We Work
              </h2>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {APPROACH_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-[#0B0B0D]/10 bg-[#F5F3EF] p-6"
                >
                  <span className="font-display text-sm font-bold text-[#0B0B0D]/40">
                    {s.step}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B0B0D]/75">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B0B0D]/60">
                What We Create
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                Eight Disciplines, One Studio
              </h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Web & Mobile Applications",
                "AI & Machine Learning Solutions",
                "AI-Powered Digital Products",
                "Graphic Design & Brand Identity",
                "Editorial & Portrait Photography",
                "Videography & Cinematography",
                "Video Editing & Color Grading",
                "Creative Digital Experiments",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[#0B0B0D]/10 px-5 py-4 text-sm font-medium text-[#0B0B0D]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile (Ivory) */}
      <section className="bg-[#F5F3EF] py-24 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#0B0B0D]/10 bg-[#171719]">
                <Image
                  src={founder.portraitUrl}
                  alt={founder.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B0B0D]/60">
                Founder
              </p>
              <h2 className="font-display text-4xl font-bold">
                {founder.name}
              </h2>
              <p className="font-serif italic text-xl text-[#0B0B0D]/80">
                {founder.role}
              </p>
              <p className="text-base leading-relaxed text-[#0B0B0D]/80">
                {founder.bio}
              </p>
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0B0B0D]/60">
                  Skills &amp; Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[...founder.skills, ...founder.tools].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#0B0B0D]/15 bg-white px-3.5 py-1.5 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey & Milestones + CTA (Dark) */}
      <section className="bg-[#0B0B0D] py-24 text-[#F5F3EF]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
              Journey &amp; Milestones
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Studio Evolution
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MILESTONES.map((m) => (
              <div
                key={m.phase}
                className="rounded-2xl border border-white/10 bg-[#171719] p-7"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-[#C5F467]">
                  {m.phase}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8C8C94]">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 rounded-3xl border border-white/10 bg-[#171719] p-10 text-center sm:p-14">
            <h2 className="font-display text-3xl font-bold sm:text-5xl">
              Let&apos;s Collaborate
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#8C8C94]">
              Have a product, brand, or visual story in mind? Let&apos;s build
              something thoughtful together.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#C5F467] px-8 py-4 text-sm font-semibold text-[#0B0B0D] transition-all hover:bg-[#d4fa82]"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
