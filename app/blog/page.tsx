import { pageSeo } from '@/config/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calendar, User, Tag } from 'lucide-react';
import { blogPosts, blogCategories } from '@/data/blog';
import { blogImages, siteImages } from '@/config/images';
import { DynamicImage } from '@/components/site/dynamic-image';
import { Reveal } from '@/components/site/reveal';
import { CTASection } from '@/components/site/cta-section';

export const metadata: Metadata = pageSeo('/blog', 'Interior Manufacturing Guides', 'Articles and guides on CNC cutting, interior manufacturing, edge banding, mica pressing, material selection and the Kerala interior industry from Ambience Interior Factory.');

export default function BlogPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border bg-white py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">Blog</p>
            <h1 className="heading-lg mt-3">Insights & Guides</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Articles and guides on interior manufacturing, CNC cutting,
              materials and the Kerala interior industry — created to help
              designers, architects and contractors make informed production
              decisions.
            </p>
          </Reveal>

          {/* Categories */}
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-2">
              {blogCategories.map((cat) => (
                <span
                  key={cat}
                  className="border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground/80"
                >
                  {cat}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Blog grid */}
      <section className="bg-secondary/20 py-16 sm:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => {
              const image = blogImages[post.slug] ?? siteImages.factoryInterior;
              return (
                <Reveal key={post.slug} delay={(i % 3) * 0.1}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full flex-col overflow-hidden border border-border bg-white transition-all hover:border-foreground/30 hover:shadow-lg"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <DynamicImage
                        src={image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 group-hover:scale-105"
                      />
                      {post.isPlaceholder && (
                        <span className="absolute right-3 top-3 bg-white/90 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground backdrop-blur-sm">
                          Demo
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Tag className="h-3 w-3" />
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(post.date)}
                        </span>
                      </div>
                      <h2 className="mt-3 text-lg font-semibold leading-snug tracking-tight">
                        {post.title}
                      </h2>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <User className="h-3 w-3" />
                          {post.author}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.1em] text-foreground/70 transition-colors group-hover:text-foreground">
                          Read
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
