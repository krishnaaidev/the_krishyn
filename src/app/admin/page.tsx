"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import {
  FolderKanban,
  Inbox,
  Image as ImageIcon,
  Film,
  FileText,
  ArrowUpRight,
  Loader2,
} from "lucide-react";

interface DashboardStats {
  totalProjects: number;
  publishedProjects: number;
  totalEnquiries: number;
  pendingEnquiries: number;
  totalPhotos: number;
  publishedFilms: number;
  totalBlogs: number;
  publishedBlogs: number;
}

export default function AdminOverviewPage() {
  const { authFetch } = useAdminAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    authFetch("/api/admin/stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setStats(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authFetch]);

  const cards = [
    {
      label: "Total Projects",
      value: stats?.totalProjects ?? 0,
      sub: `${stats?.publishedProjects ?? 0} published`,
      icon: FolderKanban,
      href: "/admin/projects",
    },
    {
      label: "Total Enquiries",
      value: stats?.totalEnquiries ?? 0,
      sub: `${stats?.pendingEnquiries ?? 0} pending`,
      icon: Inbox,
      href: "/admin/enquiries",
    },
    {
      label: "Photography Uploads",
      value: stats?.totalPhotos ?? 0,
      sub: "Gallery archive",
      icon: ImageIcon,
      href: "/admin/gallery",
    },
    {
      label: "Published Films",
      value: stats?.publishedFilms ?? 0,
      sub: "Video showcase",
      icon: Film,
      href: "/admin/films",
    },
    {
      label: "Blog Articles",
      value: stats?.totalBlogs ?? 0,
      sub: `${stats?.publishedBlogs ?? 0} published`,
      icon: FileText,
      href: "/admin/blog",
    },
  ];

  return (
    <AdminShell
      title="Dashboard Overview"
      description="Monitor studio content, incoming project enquiries, and media assets."
    >
      {loading ? (
        <div className="flex items-center gap-2 text-sm text-[#8C8C94]">
          <Loader2 className="h-4 w-4 animate-spin text-[#C5F467]" />
          Loading statistics...
        </div>
      ) : (
        <div className="space-y-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  href={card.href}
                  className="group rounded-2xl border border-current/10 bg-[#171719]/60 p-6 transition-all hover:border-[#C5F467]/50"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#C5F467]" />
                    <ArrowUpRight className="h-4 w-4 text-[#8C8C94] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-5 font-display text-4xl font-bold">
                    {card.value}
                  </p>
                  <p className="mt-1 text-sm font-medium">{card.label}</p>
                  <p className="mt-0.5 text-xs text-[#8C8C94]">{card.sub}</p>
                </Link>
              );
            })}
          </div>

          <div className="rounded-2xl border border-current/10 bg-[#171719]/50 p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold">
              Quick Actions
            </h2>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "New Project", href: "/admin/projects" },
                { label: "Add Design", href: "/admin/designs" },
                { label: "Write Blog Post", href: "/admin/blog" },
                { label: "Upload Photos", href: "/admin/gallery" },
                { label: "Add Film", href: "/admin/films" },
                { label: "Review Enquiries", href: "/admin/enquiries" },
                { label: "Edit Site Settings", href: "/admin/settings" },
              ].map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="rounded-full border border-current/15 px-4 py-2 text-xs font-semibold transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
                >
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
