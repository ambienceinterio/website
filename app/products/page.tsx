import { pageSeo } from '@/config/seo';
import type { Metadata } from 'next';
import { products } from '@/data/products';
import { ProductCard } from '@/components/site/product-card';
import { Reveal } from '@/components/site/reveal';
import { CTASection } from '@/components/site/cta-section';

export const metadata: Metadata = pageSeo('/products', 'Custom Interiors and CNC Products in Trivandrum', 'Explore the full range of interior and architectural components manufactured at Ambience Interior Factory — from facades and pergolas to CNC cuttings and custom components.');

export default function ProductsPage() {
  return (
    <>
      {/* Page header */}
      <section className="site-page-intro">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow">Products</p>
            <h1 className="heading-lg mt-3">Custom Interiors and Architectural Components</h1>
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
      <section className="bg-brand-wash py-16 sm:py-24">
        <div className="container-wide">
          <ul className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <li key={product.slug}>
                <Reveal delay={(index % 3) * 0.06} className="h-full">
                  <ProductCard product={product} compact />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
