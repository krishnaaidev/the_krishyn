"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare } from "lucide-react";

export function FloatingContactButton() {
  const pathname = usePathname();
  if (pathname === "/contact" || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <Link
      href="/contact"
      data-no-print="true"
      aria-label="Start a project or contact us"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#C5F467] px-4 py-3 text-xs font-semibold text-[#0B0B0D] shadow-xl transition-transform hover:scale-105 hover:bg-[#d4fa82]"
    >
      <MessageSquare className="h-4 w-4" />
      <span className="hidden sm:inline">Let&apos;s Talk</span>
    </Link>
  );
}
