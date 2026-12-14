import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Clear project cancellation and refund terms at The Krishyn.",
};

export default async function RefundPolicyPage() {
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
            Refund Policy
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
              1. Transparent Project Agreements
            </h2>
            <p>
              All engagements with {settings.agencyName} are governed by a
              written scope and milestone schedule agreed before payment, with
              no hidden fees.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              2. Cancellation Before Work Begins
            </h2>
            <p>
              If a project is cancelled in writing before kickoff or resource
              allocation begins, any advance deposit is eligible for a full
              refund within 7 business days.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              3. Milestone-Based Refunds During Active Projects
            </h2>
            <p>
              Once work is underway, completed and approved milestones are
              non-refundable, while any unstarted milestone prepayments are
              refunded in full.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              4. Requesting a Refund
            </h2>
            <p>
              To request a cancellation or refund review, email{" "}
              <a
                href={`mailto:${settings.contactEmail}`}
                className="font-semibold underline"
              >
                {settings.contactEmail}
              </a>{" "}
              with your project reference.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
