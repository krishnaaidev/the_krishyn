import { Quote } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import type { Testimonial } from "@/types";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const published = testimonials.filter((t) => t.published);
  if (published.length === 0) return null;

  return (
    <section className="bg-[#0B0B0D]/80 py-24 text-[#F5F3EF] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="space-y-3 border-b border-white/10 pb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
              Testimonials
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Words From Collaborators
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {published.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#171719] p-7">
                <div className="space-y-4">
                  <Quote className="h-6 w-6 text-[#C5F467]" />
                  <p className="text-sm leading-relaxed text-[#F5F3EF]/90 sm:text-base">
                    &ldquo;{item.message}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-display text-base font-semibold text-[#F5F3EF]">
                    {item.clientName}
                  </p>
                  <p className="text-xs text-[#8C8C94]">
                    {item.role}
                    {item.company ? ` • ${item.company}` : ""}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
