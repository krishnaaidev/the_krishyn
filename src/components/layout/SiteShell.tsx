import type { ReactNode } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import type { ServiceItem, SiteSettings } from "@/types";

interface SiteShellProps {
  children: ReactNode;
  settings?: SiteSettings;
  services?: ServiceItem[];
}

export function SiteShell({ children, settings, services }: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} services={services} />
    </div>
  );
}
