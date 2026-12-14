"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { SiteSearch } from "@/components/navigation/SiteSearch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Designs", href: "/designs" },
  { label: "Photography", href: "/photography" },
  { label: "Films", href: "/films" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled || !isHome || mobileOpen
          ? "bg-[#0B0B0D]/90 backdrop-blur-md border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:rounded-full focus:bg-[#C5F467] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0B0B0D]"
      >
        Skip to main content
      </a>
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8"
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-[0.14em] text-[#F5F3EF] transition-colors hover:text-[#C5F467]"
        >
          THE KRISHYN<span className="text-[#C5F467]">.</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative text-sm font-medium transition-colors py-1",
                    active
                      ? "text-[#C5F467]"
                      : "text-[#F5F3EF]/80 hover:text-[#F5F3EF]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#C5F467]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA & Tools */}
        <div className="hidden lg:flex items-center gap-2.5">
          <SiteSearch />
          <ThemeToggle />
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C5F467] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#0B0B0D] transition-all hover:bg-[#d4fa82]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <SiteSearch />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F5F3EF] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-[#0B0B0D] px-6 py-6 lg:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block py-2 font-display text-2xl font-medium transition-colors",
                      active ? "text-[#C5F467]" : "text-[#F5F3EF]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/playground"
                className="block py-2 font-display text-lg text-[#8C8C94] hover:text-[#F5F3EF]"
              >
                Playground
              </Link>
            </li>
          </ul>
          <div className="mt-6 pt-6 border-t border-white/10">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C5F467] px-6 py-3.5 text-sm font-semibold text-[#0B0B0D]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
