import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing use of The Krishyn website.",
};

export default async function TermsPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
  ]);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-[#0B0B0D] pt-36 pb-16 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
            Legal
          </p>
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-[#8C8C94]">
            Last updated: December 15, 2026
          </p>
        </div>
      </section>

      <section className="bg-[#F5F3EF] py-16 text-[#0B0B0D]">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-[#0B0B0D]/85 sm:text-base">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              1. Studio Services &amp; Transparent Pricing
            </h2>
            <p>
              All services offered by {settings.agencyName} (web &amp; mobile
              development, AI solutions, design, photography, videography, and
              post-production) are scoped in writing prior to commencement with
              clear milestones and zero hidden fees.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              2. Intellectual Property &amp; Copyright
            </h2>
            <p>
              All original copy, code, 3D visuals, photography, films, and
              brand designs displayed on this website belong to{" "}
              {settings.agencyName} and {settings.founderInformation.name}, or
              are displayed with permission. Unauthorized reproduction or
              redistribution is prohibited.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              3. Acceptable Use
            </h2>
            <p>
              You agree not to attempt unauthorized access to administrative
              routes, bypass rate limits, or submit automated spam through our
              forms.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              4. Contact
            </h2>
            <p>
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${settings.contactEmail}`}
                className="font-semibold underline"
              >
                {settings.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
