"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { DEFAULT_SERVICES, DEFAULT_SITE_SETTINGS } from "@/config/site";
import type { ServiceItem, SiteSettings } from "@/types";

interface FooterProps {
  settings?: SiteSettings;
  services?: ServiceItem[];
}

export function Footer({
  settings = DEFAULT_SITE_SETTINGS,
  services = DEFAULT_SERVICES,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const exploreLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Designs", href: "/designs" },
    { label: "Photography", href: "/photography" },
    { label: "Films", href: "/films" },
    { label: "Blog", href: "/blog" },
    { label: "Playground", href: "/playground" },
    { label: "Contact", href: "/contact" },
  ];

  const socialItems = [
    { label: "Studio IG", handle: "@the_krishyn", href: settings.socialLinks.instagram },
    {
      label: "Photography",
      handle: "@bruh.vision",
      href: settings.socialLinks.photographyInstagram || "",
    },
    {
      label: "Founder IG",
      handle: "@krishna.ai.dev",
      href: settings.socialLinks.founderInstagram || "",
    },
    { label: "YouTube", handle: "@the_krishyn", href: settings.socialLinks.youtube },
    { label: "LinkedIn", handle: "Suman Krishna", href: settings.socialLinks.linkedin },
    { label: "GitHub", handle: "@krishnaaidev", href: settings.socialLinks.github },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="border-t border-white/10 bg-[#0B0B0D]/95 text-[#F5F3EF] backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        {/* Top Editorial Banner */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-12 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-block font-display text-3xl font-bold tracking-[0.14em] text-[#F5F3EF] sm:text-4xl"
            >
              {settings.agencyName}
              <span className="text-[#C5F467]">.</span>
            </Link>
            <p className="font-serif italic text-lg text-[#C5F467] sm:text-xl">
              {settings.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#C5F467] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D] transition-colors hover:bg-[#d4fa82]"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-medium text-[#F5F3EF] transition-colors hover:border-[#C5F467] hover:text-[#C5F467] cursor-pointer"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Studio Bio & Direct Contact */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#171719] px-3.5 py-1.5 text-[11px] font-medium text-[#8C8C94]">
              <span className="h-2 w-2 rounded-full bg-[#C5F467]" />
              Open for select collaborations
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#8C8C94]">
              Technology that works. Design that speaks. Stories that stay.
              Independent digital creative studio founded by{" "}
              <span className="text-[#F5F3EF]">
                {settings.founderInformation.name}
              </span>
              .
            </p>

            <a
              href={`mailto:${settings.contactEmail}`}
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#171719] px-4 py-2.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
            >
              <Mail className="h-4 w-4 text-[#C5F467]" />
              {settings.contactEmail}
            </a>
          </div>

          {/* Explore (2-column compact layout) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C8C94]">
              Explore
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#F5F3EF]/80 transition-colors hover:text-[#C5F467]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C8C94]">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[#F5F3EF]/80 transition-colors hover:text-[#C5F467]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C8C94]">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              {socialItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.handle}
                    className="inline-flex items-center gap-1.5 text-[#F5F3EF]/80 transition-colors hover:text-[#C5F467]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8C8C94]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#8C8C94] md:flex-row md:items-center">
          <p>
            &copy; 2026 {settings.agencyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#C5F467]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#C5F467]">
              Terms
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#C5F467]">
              Cookie Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-[#C5F467]">
              Refund Policy
            </Link>
          </div>
          <p>
            Built with creativity by{" "}
            <span className="text-[#F5F3EF]">
              {settings.founderInformation.name}
            </span>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
