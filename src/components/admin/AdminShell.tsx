"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  Layers,
  Image as ImageIcon,
  Palette,
  Film,
  FileText,
  Inbox,
  MessageSquareQuote,
  Settings,
  LogOut,
  Sun,
  Moon,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { cn } from "@/lib/utils/cn";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Services", href: "/admin/services", icon: Layers },
  { label: "Gallery", href: "/admin/gallery", icon: ImageIcon },
  { label: "Designs", href: "/admin/designs", icon: Palette },
  { label: "Films", href: "/admin/films", icon: Film },
  { label: "Blog", href: "/admin/blog", icon: FileText },
  { label: "Enquiries", href: "/admin/enquiries", icon: Inbox },
  { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const { user, logout } = useAdminAuth();
  const [lightTheme, setLightTheme] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      className={cn(
        "min-h-screen overflow-x-hidden transition-colors",
        lightTheme
          ? "bg-[#F5F3EF] text-[#0B0B0D]"
          : "bg-[#0B0B0D] text-[#F5F3EF]"
      )}
    >
      {/* Top mobile bar */}
      <div
        className={cn(
          "flex items-center justify-between border-b px-5 py-4 lg:hidden",
          lightTheme
            ? "border-[#0B0B0D]/10 bg-white"
            : "border-white/10 bg-[#171719]"
        )}
      >
        <Link href="/admin" className="font-display text-base font-bold tracking-widest">
          THE KRISHYN <span className="text-[#C5F467]">ADMIN</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle admin menu"
          className="rounded-lg border border-current/15 p-2"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className="relative flex min-w-0">
        {mobileOpen && (
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
          />
        )}
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 w-64 shrink-0 flex-col justify-between border-r p-6 transition-transform lg:static lg:flex lg:translate-x-0",
            mobileOpen ? "flex translate-x-0" : "-translate-x-full",
            lightTheme
              ? "border-[#0B0B0D]/10 bg-white"
              : "border-white/10 bg-[#171719]"
          )}
        >
          <div className="space-y-8">
            <div>
              <Link
                href="/admin"
                className="font-display text-lg font-bold tracking-[0.14em]"
              >
                THE KRISHYN<span className="text-[#C5F467]">.</span>
              </Link>
              <p className="mt-1 text-[11px] uppercase tracking-widest text-[#8C8C94]">
                Studio CMS
              </p>
            </div>

            <nav aria-label="Admin Navigation" className="space-y-1">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#C5F467] text-[#0B0B0D] font-semibold"
                        : lightTheme
                        ? "text-[#0B0B0D]/75 hover:bg-[#F5F3EF]"
                        : "text-[#8C8C94] hover:bg-white/5 hover:text-[#F5F3EF]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 border-t border-current/10 pt-5">
            <div className="truncate text-xs text-[#8C8C94]">
              {user?.email}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLightTheme((v) => !v)}
                aria-label="Toggle admin theme"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-current/15 px-3 py-2 text-xs font-medium hover:border-[#C5F467] cursor-pointer"
              >
                {lightTheme ? (
                  <>
                    <Moon className="h-3.5 w-3.5" /> Dark
                  </>
                ) : (
                  <>
                    <Sun className="h-3.5 w-3.5" /> Light
                  </>
                )}
              </button>
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center justify-center rounded-lg border border-current/15 p-2 text-xs hover:border-[#C5F467]"
                aria-label="View public site"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={logout}
                aria-label="Sign out"
                className="inline-flex items-center justify-center rounded-lg border border-red-500/30 p-2 text-xs text-red-400 hover:bg-red-500/10 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10 max-w-6xl">
          <div className="mb-8 border-b border-current/10 pb-6">
            <h1 className="font-display text-3xl font-bold">{title}</h1>
            {description && (
              <p className="mt-1.5 text-sm text-[#8C8C94]">{description}</p>
            )}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
