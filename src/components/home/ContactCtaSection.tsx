import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import type { HomepageContent } from "@/types";
import { DEFAULT_SITE_SETTINGS } from "@/config/site";

interface ContactCtaSectionProps {
  content?: HomepageContent;
}

export function ContactCtaSection({
  content = DEFAULT_SITE_SETTINGS.homepageContent,
}: ContactCtaSectionProps) {
  return (
    <section className="bg-[#171719]/85 py-24 text-[#F5F3EF] lg:py-32">
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
            Start a Conversation
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">
            {content.contactCtaHeading}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#8C8C94] sm:text-lg">
            {content.contactCtaBody}
          </p>
          <div className="mt-10 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#C5F467] px-8 py-4 text-sm font-semibold text-[#0B0B0D] transition-all hover:bg-[#d4fa82]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
