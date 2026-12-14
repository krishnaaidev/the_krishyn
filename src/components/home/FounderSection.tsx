import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import type { FounderInfo, SocialLinks } from "@/types";

interface FounderSectionProps {
  founder: FounderInfo;
  socialLinks: SocialLinks;
}

export function FounderSection({ founder, socialLinks }: FounderSectionProps) {
  const links = [
    { label: "Portfolio", href: founder.portfolioUrl || "" },
    { label: "GitHub", href: socialLinks.github },
    { label: "LinkedIn", href: socialLinks.linkedin },
    { label: "Founder IG (@krishna.ai.dev)", href: socialLinks.founderInstagram || "" },
    { label: "Studio IG (@the_krishyn)", href: socialLinks.instagram },
    { label: "YouTube", href: socialLinks.youtube },
  ].filter((l) => Boolean(l.href));

  return (
    <section className="bg-[#F5F3EF]/90 py-24 text-[#0B0B0D] backdrop-blur-[2px] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#0B0B0D]/10 bg-[#171719]">
              <Image
                src={founder.portraitUrl}
                alt={founder.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0B0B0D]/60">
              Founder &amp; Creative Director
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              {founder.name}
            </h2>
            <p className="font-serif italic text-xl text-[#0B0B0D]/80">
              {founder.role}
            </p>

            <p className="text-base leading-relaxed text-[#0B0B0D]/80">
              {founder.bio}
            </p>

            <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2">
              <div className="rounded-xl border border-[#0B0B0D]/10 bg-white p-5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0B0B0D]/60">
                  Technology Background
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0B0B0D]/80">
                  {founder.techBackground}
                </p>
              </div>
              <div className="rounded-xl border border-[#0B0B0D]/10 bg-white p-5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0B0B0D]/60">
                  Creative Focus
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0B0B0D]/80">
                  {founder.creativeInterests}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0B0B0D]/60">
                Skills &amp; Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {[...founder.skills.slice(0, 4), ...founder.tools.slice(0, 4)].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#0B0B0D]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#0B0B0D]"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#0B0B0D]/10">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0D] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5F3EF] transition-colors hover:bg-[#171719]"
              >
                Full Story
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C5F467]" />
              </Link>
              <div className="flex flex-wrap gap-4">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#0B0B0D]/80 hover:text-[#0B0B0D] hover:underline"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
