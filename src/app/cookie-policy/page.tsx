import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Details on essential storage and analytics consent at The Krishyn.",
};

export default async function CookiePolicyPage() {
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
            Cookie Policy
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
              1. Essential Storage
            </h2>
            <p>
              We store your theme preference (`krishyn_theme`) and your cookie
              consent decision (`krishyn_cookie_consent`) in browser
              localStorage. Admin authentication uses Firebase Auth session
              tokens strictly on `/admin`.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              2. Optional Aggregate Analytics
            </h2>
            <p>
              When you choose &ldquo;Accept All&rdquo; on our consent banner, we
              use a temporary `sessionStorage` flag (`krishyn_visited`) to count
              unique visits and aggregate page views without tracking you across
              other websites. Selecting &ldquo;Essential Only&rdquo; skips
              analytics counting completely.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
              3. Third-Party Embeds
            </h2>
            <p>
              Video players embedded on `/films` (YouTube, Vimeo, Google Drive,
              Instagram) only load when you click Play on a film card.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
