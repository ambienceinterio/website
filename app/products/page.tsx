import { pageSeo } from '@/config/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { products } from '@/data/products';
import { productImages } from '@/config/images';
import { DynamicImage } from '@/components/site/dynamic-image';
import { Reveal } from '@/components/site/reveal';
import { CTASection } from '@/components/site/cta-section';

export const metadata: Metadata = pageSeo('/products', 'Furniture Components Manufactured in Kerala', 'Explore the full range of interior and architectural components manufactured at Ambience Interior Factory — from facades and pergolas to CNC cuttings and custom components.');

export default function ProductsPage() {
  return (
    <>
      {/* Page header */}
      <section className="border-b border-border bg-white py-16 sm:py-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">Products</p>
            <h1 className="heading-lg mt-3">What We Manufacture</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              From architectural elements to interior components, our factory
              supports a wide range of custom production requirements. Every
              component is manufactured to specification with precision cutting,
              finishing and quality control.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Product grid */}
      <section className="bg-secondary/20 py-16 sm:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => {
              const images = productImages[product.slug];
              return (
                <Reveal key={product.slug} delay={(i % 3) * 0.1}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="group block overflow-hidden border border-border bg-white transition-all hover:border-foreground/30 hover:shadow-lg"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <DynamicImage
                        src={images?.hero ?? ''}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 bg-white/90 px-2.5 py-1 text-xs font-medium tabular-nums backdrop-blur-sm">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                        {product.category}
                      </p>
                      <h2 className="mt-2 text-lg font-semibold tracking-tight">
                        {product.name}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {product.shortDescription}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-foreground/70 transition-colors group-hover:text-foreground">
                        View Details
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </span>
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
