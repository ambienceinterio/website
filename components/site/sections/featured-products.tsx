import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { products } from '@/data/products';
import { productImages } from '@/config/images';
import { DynamicImage } from '@/components/site/dynamic-image';
import { Reveal } from '@/components/site/reveal';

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
          {products.map((product, index) => (
            <li key={product.slug}>
              <Reveal delay={index % 2 ? 0.07 : 0} y={24} startOpacity={0.55} className="h-full">
                <Link
                  href={`/products/${product.slug}`}
                  aria-label={`View ${product.name}`}
                  className="group relative isolate flex h-full min-h-[21rem] items-end overflow-hidden rounded-2xl bg-charcoal text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-dark lg:min-h-[24rem]"
                >
                  <DynamicImage
                    src={productImages[product.slug]?.hero ?? ''}
                    alt=""
                    fill
                    sizes="(min-width: 1440px) 662px, (min-width: 768px) 50vw, 100vw"
                    className="absolute inset-0 -z-20"
                    imgClassName="motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-transparent" />

                  <div className="flex w-full items-end justify-between gap-4 p-5 sm:p-7">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/85">{product.category}</p>
                      <h3 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                        {product.name}
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/90">{product.shortDescription}</p>
                    </div>

                    <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/60 bg-black/25 transition-colors group-hover:bg-white group-hover:text-charcoal group-focus-visible:bg-white group-focus-visible:text-charcoal">
                      <ArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
