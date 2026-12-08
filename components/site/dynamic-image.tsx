'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface DynamicImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  aspect?: 'video' | 'square' | 'wide' | 'tall' | 'auto';
  fill?: boolean;
}

export function DynamicImage({
  src,
  alt,
  className,
  imgClassName,
  priority,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  aspect = 'video',
  fill = false,
}: DynamicImageProps) {
  const aspectClass = {
    video: 'aspect-video',
    square: 'aspect-square',
    wide: 'aspect-[21/9]',
    tall: 'aspect-[3/4]',
    auto: '',
  }[aspect];

  if (fill) {
    return (
      <div className={cn('relative overflow-hidden bg-secondary', className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn('object-cover', imgClassName)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-secondary',
        aspectClass,
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn('object-cover transition-transform duration-700', imgClassName)}
      />
    </div>
  );
}
