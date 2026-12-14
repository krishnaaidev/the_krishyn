import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { ContactForm } from "@/components/forms/ContactForm";
import { CopyButton } from "@/components/ui/CopyButton";
import { FaqSection } from "@/components/home/FaqSection";
import {
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with The Krishyn. Enquire about web & app development, AI solutions, brand design, photography, or films.",
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
  ]);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-[#0B0B0D] pt-36 pb-20 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
            Start a Project
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
            Have an idea? Let&apos;s make it real.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#8C8C94] sm:text-lg">
            Share your project details below. Every enquiry is reviewed directly
            and answered with thoughtful next steps.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F3EF] py-20 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-8">
              <div className="rounded-3xl border border-[#0B0B0D]/10 bg-white p-8 space-y-5">
                <h2 className="font-display text-xl font-bold">
                  Direct Contact
                </h2>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="inline-flex items-center gap-2.5 text-sm font-medium text-[#0B0B0D] hover:underline"
                  >
                    <Mail className="h-4 w-4" />
                    {settings.contactEmail}
                  </a>
                  <CopyButton value={settings.contactEmail} label="Copy" />
                </div>
                <div className="pt-4 border-t border-[#0B0B0D]/10 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#8C8C94]">
                    Social Channels
                  </p>
                  <div className="flex flex-col gap-2 text-sm">
                    {[
                      { label: "Instagram", href: settings.socialLinks.instagram },
                      { label: "YouTube", href: settings.socialLinks.youtube },
                      { label: "LinkedIn", href: settings.socialLinks.linkedin },
                      { label: "GitHub", href: settings.socialLinks.github },
                    ]
                      .filter((s) => Boolean(s.href))
                      .map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#0B0B0D]/80 hover:text-[#0B0B0D]"
                        >
                          {s.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-12">
              <Suspense
                fallback={
                  <div className="h-96 rounded-3xl border border-[#0B0B0D]/10 bg-white p-8 animate-pulse" />
                }
              >
                <ContactForm />
              </Suspense>
              <FaqSection />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
