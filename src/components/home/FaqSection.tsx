"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const FAQ_ITEMS = [
  {
    q: "How does pricing work, and are there any hidden fees?",
    a: "Every project is scoped transparently before work begins. You receive a clear written proposal covering deliverables, milestones, timeline, and total cost—with zero hidden fees.",
  },
  {
    q: "What is your typical project timeline?",
    a: "Brand identity and design sprints typically take 1–3 weeks. Full-stack web, mobile, or AI engineering projects range from 3–8 weeks depending on scope.",
  },
  {
    q: "How do revisions and milestones work?",
    a: "Each phase includes structured review checkpoints so we align on design direction and technical functionality early.",
  },
  {
    q: "What is your cancellation and refund policy?",
    a: "Projects cancelled before work begins are eligible for a full refund of any advance deposit. Once work is underway, billing applies only to completed milestones. Full details are on our Refund Policy page.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      <h2 className="font-display text-2xl font-bold text-[#0B0B0D]">
        Frequently Asked Questions
      </h2>
      <div className="divide-y divide-[#0B0B0D]/10 rounded-3xl border border-[#0B0B0D]/10 bg-white">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="p-6">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 text-left font-display text-base font-semibold text-[#0B0B0D] cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              {isOpen && (
                <p className="mt-3 text-sm leading-relaxed text-[#0B0B0D]/75">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
