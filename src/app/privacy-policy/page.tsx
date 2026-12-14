import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How The Krishyn collects, uses, and protects only necessary personal data.",
};

export default async function PrivacyPolicyPage() {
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
            Privacy Policy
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
              1. Data Minimization — Only What Is Necessary
            </h2>
            <p>
              {settings.agencyName} collects only the information strictly
              necessary to respond to your project enquiries. When you submit
              our contact form, we collect your name, email address, selected
              service, project description, and any optional details you choose
              to share (company, budget, timeline, reference URL, and UTM
              campaign parameters).
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              2. How We Use Your Information
            </h2>
            <p>
              Enquiry details are stored securely in Google Cloud Firestore and
              used solely to evaluate your request and communicate with you. We
              never sell, rent, or trade your personal information to third
              parties.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              3. Aggregate Analytics &amp; Consent
            </h2>
            <p>
              With your consent via the cookie banner, we record aggregate
              anonymous page-view counts without storing personal profiles or
              cross-site advertising trackers. Choosing &ldquo;Essential Only&rdquo;
              disables analytics tracking.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              4. Third-Party Embeds &amp; Services
            </h2>
            <p>
              Pages featuring external videos (YouTube, Vimeo, Google Drive, or
              Instagram) or spam protection (Google reCAPTCHA) may transmit your
              IP address to those providers when you interact with them.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              5. Your Rights &amp; Contact
            </h2>
            <p>
              You may request access, correction, or deletion of your enquiry
              data at any time by emailing{" "}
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
