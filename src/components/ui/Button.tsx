import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "dark" | "outline" | "outlineDark" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-[#C5F467] text-[#0B0B0D] hover:bg-[#d4fa82] font-semibold border border-[#C5F467]",
      dark: "bg-[#0B0B0D] text-[#F5F3EF] hover:bg-[#171719] border border-white/15 font-medium",
      outline:
        "bg-transparent text-[#F5F3EF] border border-white/25 hover:border-[#C5F467] hover:text-[#C5F467] font-medium",
      outlineDark:
        "bg-transparent text-[#0B0B0D] border border-[#0B0B0D]/25 hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-[#F5F3EF] font-medium",
      ghost:
        "bg-transparent text-[#8C8C94] hover:text-[#F5F3EF] hover:bg-white/5 font-medium",
      danger:
        "bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25 font-medium",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-9 px-4 text-xs tracking-wide",
      md: "h-11 px-6 text-sm",
      lg: "h-13 px-8 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-[#C5F467]",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
