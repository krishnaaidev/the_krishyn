import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "lime" | "dark" | "light" | "warning";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default: "bg-white/10 text-[#F5F3EF] border-white/15",
    lime: "bg-[#C5F467]/15 text-[#C5F467] border-[#C5F467]/30",
    dark: "bg-[#171719] text-[#8C8C94] border-white/10",
    light: "bg-[#0B0B0D]/10 text-[#0B0B0D] border-[#0B0B0D]/15",
    warning: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
