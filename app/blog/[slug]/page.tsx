import { RelatedResources } from '@/components/site/related-resources';
import { pageSeo } from '@/config/seo';
import { Breadcrumbs } from '@/components/site/structured-data';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calendar, User, Tag } from 'lucide-react';
import { blogPosts, getPostBySlug, getRelatedPosts } from '@/data/blog';
import { blogImages, siteImages } from '@/config/images';
import { DynamicImage } from '@/components/site/dynamic-image';
import { Reveal } from '@/components/site/reveal';
import { CTASection } from '@/components/site/cta-section';
import { faqs } from '@/data/faqs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) return {};
  const metadata = pageSeo(`/blog/${post.slug}`, post.seoTitle.split(' | ')[0], post.seoDescription, {
    url: blogImages[post.slug] ?? siteImages.factoryInterior,
    alt: `Workshop illustration for ${post.title}`,
  });
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: 'article', publishedTime: post.date, authors: [post.author] },
  };
}

// Pick a few FAQs relevant to the blog category
const blogFAQs = faqs.slice(0, 4);

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();

  const image = blogImages[post.slug] ?? siteImages.factoryInterior;
  const related = getRelatedPosts(post);

  return (
    <>
      <div className="border-b border-border bg-white py-4">
        <div className="container-wide"><Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Insights', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }]} /></div>
      </div>
      {/* Article header */}
      <section className="border-b border-border bg-white py-12 sm:py-16">
        <div className="container-wide max-w-3xl">
          <Reveal>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Tag className="h-3 w-3" />
                {post.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {formatDate(post.date)}
              </span>
              <span className="flex items-center gap-1">
                <User className="h-3 w-3" />
                {post.author}
              </span>
            </div>
            {post.isPlaceholder && (
              <p className="mt-3 inline-block bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                Development / Demo Content — not a published article
              </p>
            )}
            <h1 className="heading-lg mt-4">{post.title}</h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {post.excerpt}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Featured image */}
      <section className="border-b border-border bg-white">
        <div className="container-wide max-w-4xl">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <DynamicImage
              src={image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 66vw"
              className="h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* Article content */}
      <section className="border-b border-border bg-white py-12 sm:py-16">
        <div className="container-wide max-w-3xl">
          <article className="space-y-6">
            {post.content.map((para, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
                  {para}
                </p>
              </Reveal>
            ))}
          </article>
        </div>
      </section>

      {/* FAQ section */}
      <section className="border-b border-border bg-secondary/20 py-16">
        <div className="container-wide max-w-3xl">
          <Reveal>
            <p className="eyebrow">Related FAQ</p>
            <h2 className="heading-md mt-3">Quick Answers</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="mt-8 space-y-3">
              {blogFAQs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={`faq-${faq.id}`}
                  className="border border-border bg-white"
                >
                  <AccordionTrigger className="px-6 py-4 text-left text-sm font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="border-b border-border bg-white py-16 sm:py-24">
          <div className="container-wide">
            <Reveal>
              <p className="eyebrow">Related Articles</p>
              <h2 className="heading-md mt-3">Keep Reading</h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((rel, i) => {
                const relImage = blogImages[rel.slug] ?? siteImages.factoryInterior;
                return (
                  <Reveal key={rel.slug} delay={i * 0.08}>
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="group block overflow-hidden border border-border bg-white transition-all hover:border-foreground/30 hover:shadow-md"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <DynamicImage
                          src={relImage}
                          alt={rel.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="h-full w-full"
                          imgClassName="transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5">
                        <span className="text-xs text-muted-foreground">
                          {rel.category}
                        </span>
                        <h3 className="mt-2 text-sm font-semibold leading-snug tracking-tight">
                          {rel.title}
                        </h3>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-foreground/70 group-hover:text-foreground">
                          Read
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {post.slug === 'preparing-a-cutting-list' && (
        <section id="cutting-list-checklist" className="scroll-mt-24 border-t py-12">
          <div className="container-wide">
            <h2 className="heading-md">Cutting list checklist</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">Use one row per part. Record finished dimensions in millimetres and state whether dimensions include edge banding.</p>
            <ul className="mt-5 max-w-2xl list-disc space-y-2 pl-5 text-muted-foreground">
              <li>Part ID, cabinet or room, and quantity.</li>
              <li>Finished length, width, thickness and material specification.</li>
              <li>Grain direction, visible face and any mirrored parts.</li>
              <li>Edges to band, edging specification and any laminate requirements.</li>
              <li>Drawing revision, drilling or routing notes, and target collection date.</li>
            </ul>
            <Link href="/services/cutting-list-preparation" className="mt-5 inline-block text-primary-dark underline underline-offset-4">
              Cutting list preparation service
            </Link>
          </div>
        </section>
      )}
      <RelatedResources path={`/blog/${post.slug}`} />
      <CTASection />

      {/* Back link */}
      <div className="bg-white py-8">
        <div className="container-wide">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Articles
          </Link>
        </div>
      </div>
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
