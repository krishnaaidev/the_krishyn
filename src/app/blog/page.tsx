import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Badge } from "@/components/ui/Badge";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import { formatDate } from "@/lib/utils/cn";
import {
  getPublishedBlogs,
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export const metadata: Metadata = {
  title: "Blog & Journal",
  description:
    "Essays, engineering notes, AI insights, and creative stories from The Krishyn.",
};

export default async function BlogPage() {
  const [settings, services, posts] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getPublishedBlogs(),
  ]);

  return (
    <SiteShell settings={settings} services={services}>
      <section className="bg-[#0B0B0D] pt-36 pb-20 text-[#F5F3EF] lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5F467]">
            Journal &amp; Notes
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-6xl">
            Blog
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#8C8C94] sm:text-lg">
            Thoughts on software engineering, applied AI, design systems, and
            visual storytelling.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F3EF] py-20 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="rounded-3xl border border-[#0B0B0D]/10 bg-white p-14 text-center">
              <p className="font-display text-xl font-semibold">
                No blog articles published yet.
              </p>
              <p className="mt-2 text-sm text-[#8C8C94]">
                Publish your first article anytime from the Admin Dashboard.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0B0D]/10 bg-white"
                >
                  {post.coverImage && (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#171719]"
                    >
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="light">{post.category}</Badge>
                        <span className="text-xs text-[#8C8C94]">
                          {formatDate(post.createdAt)}
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-[#0B0B0D]">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="hover:underline"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="text-sm leading-relaxed text-[#0B0B0D]/75">
                        {post.excerpt}
                      </p>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D] hover:underline"
                    >
                      Read Article
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
