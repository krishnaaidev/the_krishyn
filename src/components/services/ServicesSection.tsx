import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import type { ServiceItem } from "@/types";

interface ServicesSectionProps {
  services: ServiceItem[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section className="bg-[#0B0B0D]/80 py-24 text-[#F5F3EF] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
                Capabilities
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Multidisciplinary Craft
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F3EF] transition-colors hover:text-[#C5F467]"
            >
              View all services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171719] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5F467]/50"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0D]">
                  <Image
                    src={service.coverImage}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 rounded-full bg-[#0B0B0D]/80 px-3 py-1 text-[11px] font-medium tracking-widest text-[#C5F467] backdrop-blur-sm">
                    0{index + 1}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <h3 className="font-display text-xl font-semibold text-[#F5F3EF] transition-colors group-hover:text-[#C5F467]">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#8C8C94]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5F3EF] transition-colors group-hover:text-[#C5F467]">
                    <span>Explore service</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
