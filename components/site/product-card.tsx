import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DynamicImage } from '@/components/site/dynamic-image';
import { productImages } from '@/config/images';
import type { Product } from '@/data/products';
import { cn } from '@/lib/utils';

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const Heading = compact ? 'h2' : 'h3';

  return (
    <Link
      href={`/products/${product.slug}`}
      aria-label={`View ${product.name}`}
      className={cn(
        'group relative isolate flex h-full items-end overflow-hidden rounded-2xl bg-charcoal text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-dark',
        compact ? 'min-h-[19rem]' : 'min-h-[21rem] lg:min-h-[24rem]'
      )}
    >
      <DynamicImage
        src={productImages[product.slug]?.hero ?? ''}
        alt=""
        fill
        sizes={compact
          ? '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
          : '(min-width: 1440px) 662px, (min-width: 768px) 50vw, 100vw'}
        className="absolute inset-0 -z-20"
        imgClassName="motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-transparent" />

      <div className="flex w-full items-end justify-between gap-4 p-5 sm:p-7">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/85">{product.category}</p>
          <Heading className={cn('mt-2 text-balance font-semibold tracking-tight', compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl')}>
            {product.name}
          </Heading>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/90">{product.shortDescription}</p>
        </div>

        <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/60 bg-black/25 transition-colors group-hover:bg-white group-hover:text-charcoal group-focus-visible:bg-white group-focus-visible:text-charcoal">
          <ArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
