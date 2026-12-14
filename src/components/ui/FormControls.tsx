import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  tone?: "dark" | "light";
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, tone = "dark", ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#C5F467] disabled:opacity-50",
          tone === "dark"
            ? "border-white/15 bg-[#171719] text-[#F5F3EF] placeholder:text-[#8C8C94]"
            : "border-[#0B0B0D]/15 bg-white text-[#0B0B0D] placeholder:text-[#8C8C94]",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  tone?: "dark" | "light";
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, tone = "dark", ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#C5F467] disabled:opacity-50",
          tone === "dark"
            ? "border-white/15 bg-[#171719] text-[#F5F3EF] placeholder:text-[#8C8C94]"
            : "border-[#0B0B0D]/15 bg-white text-[#0B0B0D] placeholder:text-[#8C8C94]",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  tone?: "dark" | "light";
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, tone = "dark", ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#C5F467] disabled:opacity-50",
          tone === "dark"
            ? "border-white/15 bg-[#171719] text-[#F5F3EF]"
            : "border-[#0B0B0D]/15 bg-white text-[#0B0B0D]",
          className
        )}
        {...props}
      />
    );
  }
);
Select.displayName = "Select";
