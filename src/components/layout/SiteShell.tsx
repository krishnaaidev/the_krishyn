"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { VisitTracker } from "@/components/analytics/VisitTracker";
import type { ServiceItem, SiteSettings } from "@/types";

const GlobalAmbient3D = dynamic(
  () =>
    import("@/components/three/GlobalAmbient3D").then((m) => m.GlobalAmbient3D),
  { ssr: false }
);

interface SiteShellProps {
  children: ReactNode;
  settings?: SiteSettings;
  services?: ServiceItem[];
}

export function SiteShell({ children, settings, services }: SiteShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#0B0B0D]">
      <VisitTracker />
      <GlobalAmbient3D />
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <div className="relative z-10">
        <Footer settings={settings} services={services} />
      </div>
    </div>
  );
}
