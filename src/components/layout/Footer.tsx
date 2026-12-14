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

  const socialItems = [
    { label: "Instagram (@the_krishyn)", href: settings.socialLinks.instagram },
    {
      label: "Photography (@bruh.vision)",
      href: settings.socialLinks.photographyInstagram || "",
    },
    {
      label: "Founder (@krishna.ai.dev)",
      href: settings.socialLinks.founderInstagram || "",
    },
    { label: "YouTube", href: settings.socialLinks.youtube },
    { label: "LinkedIn", href: settings.socialLinks.linkedin },
    { label: "GitHub", href: settings.socialLinks.github },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="border-t border-white/10 bg-[#0B0B0D] text-[#F5F3EF]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block font-display text-2xl font-bold tracking-[0.14em] text-[#F5F3EF]"
            >
              {settings.agencyName}
              <span className="text-[#C5F467]">.</span>
            </Link>
            <p className="font-serif italic text-lg text-[#C5F467]">
              {settings.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#8C8C94]">
              Technology that works. Design that speaks. Stories that stay.
              Founded by {settings.founderInformation.name}.
            </p>
            <a
              href={`mailto:${settings.contactEmail}`}
              className="inline-flex items-center gap-2 text-sm text-[#F5F3EF] transition-colors hover:text-[#C5F467]"
            >
              <Mail className="h-4 w-4 text-[#C5F467]" />
              {settings.contactEmail}
            </a>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C8C94]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Work", href: "/work" },
                { label: "Designs", href: "/designs" },
                { label: "Photography", href: "/photography" },
                { label: "Films", href: "/films" },
                { label: "Blog", href: "/blog" },
                { label: "Playground", href: "/playground" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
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

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C8C94]">
              Services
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

          {/* Socials & Back to top */}
          <div className="lg:col-span-3 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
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
                      className="inline-flex items-center gap-1.5 text-[#F5F3EF]/80 transition-colors hover:text-[#C5F467]"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-[#F5F3EF] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#8C8C94] sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {settings.agencyName}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Built with creativity by {settings.founderInformation.name}.</span>
            <Link
              href="/admin"
              className="text-[#8C8C94]/70 transition-colors hover:text-[#F5F3EF]"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
