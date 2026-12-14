import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Badge } from "@/components/ui/Badge";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import { formatDate } from "@/lib/utils/cn";
import {
  getBlogBySlug,
  getPublishedBlogs,
  getPublishedServices,
  getSiteSettings,
} from "@/lib/firebase/public-data";

export async function generateStaticParams() {
  const posts = await getPublishedBlogs();
  if (posts.length === 0) {
    return [{ slug: "welcome" }];
  }
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: post.coverImage
      ? { images: [{ url: post.coverImage }] }
      : undefined,
  };
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0B0D]" />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}

async function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, services, post] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getBlogBySlug(slug),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <SiteShell settings={settings} services={services}>
      <article>
        <section className="bg-[#0B0B0D] pt-36 pb-16 text-[#F5F3EF] lg:pt-44">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8C8C94] hover:text-[#C5F467]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Blog
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="lime">{post.category}</Badge>
              <span className="text-xs text-[#8C8C94]">
                {formatDate(post.createdAt)}
              </span>
              {post.author && (
                <span className="text-xs text-[#8C8C94]">
                  &bull; By {post.author}
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              {post.title}
            </h1>

            <p className="text-lg leading-relaxed text-[#8C8C94]">
              {post.excerpt}
            </p>

            {post.coverImage && (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#171719]">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </section>

        <section className="bg-[#F5F3EF] py-20 text-[#0B0B0D]">
          <div className="mx-auto max-w-3xl px-6 lg:px-8 space-y-8">
            <div className="whitespace-pre-wrap text-base leading-relaxed text-[#0B0B0D]/85 sm:text-lg">
              {post.content}
            </div>

            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 border-t border-[#0B0B0D]/10 pt-8">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#0B0B0D]/15 bg-white px-3.5 py-1 text-xs font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      </article>

      <ContactCtaSection content={settings.homepageContent} />
    </SiteShell>
  );
}
