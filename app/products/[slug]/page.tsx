import { RelatedResources } from '@/components/site/related-resources';
import { pageSeo } from '@/config/seo';
import { Breadcrumbs } from '@/components/site/structured-data';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
import {
  products,
  getProductBySlug,
  getRelatedProducts,
} from '@/data/products';
import { productImages } from '@/config/images';
import { DynamicImage } from '@/components/site/dynamic-image';
import { Gallery } from '@/components/site/gallery';
import { Reveal } from '@/components/site/reveal';
import { CTASection } from '@/components/site/cta-section';
import { Button } from '@/components/ui/button';
import { buildWhatsAppLink } from '@/config/site';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  if (!product) return {};
  const preview = productImages[product.slug]?.hero;
  return pageSeo(`/products/${product.slug}`, product.seoTitle.split(' | ')[0], product.seoDescription,
    preview ? { url: preview, alt: productImages[product.slug]?.completed?.[0].alt ?? product.name } : undefined);
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();

  const images = productImages[product.slug];
  const heroImage = images?.hero ?? '';
  const galleryItems = images?.completed ??
    images?.gallery.map((src, i) => ({
      src,
      alt: `${product.name} — Image ${i + 1}`,
    })) ?? [];

  const related = getRelatedProducts(product);

  return (
    <>
      <div className="border-b border-border bg-white py-4">
        <div className="container-wide"><Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }, { name: product.name, path: `/products/${product.slug}` }]} /></div>
      </div>
      {/* Hero */}
      <section className="bg-brand-wash py-12 sm:py-16">
        <div className="container-wide grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/10]">
              <DynamicImage
                src={heroImage}
                alt={images?.completed?.[0].alt ?? product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="h-full w-full"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-5 lg:pl-4">
            <Reveal>
              <p className="eyebrow">
                {product.category}
              </p>
              <h1 className="heading-lg mt-3">{product.name}</h1>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {product.shortDescription}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild className="bg-primary text-white hover:bg-primary-dark">
                  <Link href="/contact#enquiry">Get a Free Estimate</Link>
                </Button>
                {buildWhatsAppLink() && (<Button asChild variant="outline" className="border-foreground/20">
                  <a
                    href={buildWhatsAppLink(`Hello, I would like to enquire about ${product.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Us
                  </a>
                </Button>)}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="border-t border-border bg-brand-wash py-16 sm:py-24">
        <div className="container-wide grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow">Overview</p>
              <h2 className="heading-md mt-3">About This Product</h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/80">
                {product.description}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.15}>
              <div className="site-card p-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.1em]">
                  Capabilities Used
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {product.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="h-4 w-4 shrink-0 text-foreground" />
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="border-t border-border bg-white py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">Applications</p>
            <h2 className="heading-md mt-3">Where It&apos;s Used</h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.applications.map((app, i) => (
              <Reveal key={app} delay={i * 0.08}>
                <div className="site-card h-full p-5">
                  <span className="text-xs font-semibold tabular-nums text-muted-foreground/50">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-2 text-sm font-medium leading-snug">{app}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {galleryItems.length > 0 && (
        <section className="border-t border-border bg-brand-wash py-16 sm:py-24">
          <div className="container-wide">
            <Reveal>
              <p className="eyebrow">{images?.completed ? 'Completed work' : 'Gallery'}</p>
              <h2 className="heading-md mt-3">{product.name}{!images?.completed && ' in Production'}</h2>
              <p className="mt-4 text-sm text-muted-foreground">
                {images?.completed ? 'Select a photo to see the full view.' : 'Illustrative examples of component applications.'}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8">
                <Gallery items={galleryItems} />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <section className="border-t border-border bg-white py-16 sm:py-24">
          <div className="container-wide">
            <Reveal>
              <p className="eyebrow">Related Products</p>
              <h2 className="heading-md mt-3">Explore More</h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((rel, i) => {
                const relImages = productImages[rel.slug];
                return (
                  <Reveal key={rel.slug} delay={i * 0.08} className="h-full">
                    <Link
                      href={`/products/${rel.slug}`}
                      className="site-card group block h-full overflow-hidden transition-shadow hover:shadow-md"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <DynamicImage
                          src={relImages?.hero ?? ''}
                          alt={rel.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          className="h-full w-full"
                          imgClassName="motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="text-sm font-semibold tracking-tight">
                          {rel.name}
                        </h3>
                        <span className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                          View Details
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

      {/* CTA */}
      <RelatedResources path={`/products/${product.slug}`} />
      <CTASection
        title="Need a similar product?"
        description="Share your requirements and our team will help you produce it with precision."
      />

      {/* Back link */}
      <div className="bg-white py-8">
        <div className="container-wide">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Products
          </Link>
        </div>
      </div>
    </>
  );
}

