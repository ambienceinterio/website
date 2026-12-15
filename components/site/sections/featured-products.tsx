import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/site/product-card';
import { Reveal } from '@/components/site/reveal';

const featuredSlugs = new Set(['facades', 'kitchen-interiors', 'cnc-cuttings', 'custom-components']);
const featuredProducts = products.filter(({ slug }) => featuredSlugs.has(slug));

export function FeaturedProductsSection() {
  return (
    <section aria-labelledby="manufacture-heading" className="border-b border-border bg-white py-16 sm:py-24">
      <div className="container-wide">
        <Reveal>
          <h2 id="manufacture-heading" className="heading-lg">What We Manufacture</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Explore the architectural elements, interior fittings, and custom components we manufacture.
          </p>
        </Reveal>

        <ul className="mt-8 grid auto-rows-fr gap-4 sm:mt-10 md:grid-cols-2 md:gap-5">
          {featuredProducts.map((product, index) => (
            <li key={product.slug}>
              <Reveal delay={index % 2 ? 0.07 : 0} y={24} startOpacity={0.55} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center">
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-3 rounded-full border border-primary-dark px-5 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-primary-dark hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-dark"
          >
            View all products
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
