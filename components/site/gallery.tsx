'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GalleryItem {
  src: string;
  thumbnail?: string;
  alt: string;
}

interface GalleryProps {
  items: GalleryItem[];
  preview?: boolean;
}

export function Gallery({ items, preview = false }: GalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const close = () => dialog.current?.close();
  const isOpen = lightboxIndex !== null;
  const next = useCallback(
    () => setLightboxIndex((prev) => (prev === null ? prev : (prev + 1) % items.length)),
    [items.length]
  );
  const prev = useCallback(
    () => setLightboxIndex((p) => (p === null ? p : (p - 1 + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  // Touch swipe for mobile
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
    setTouchStart(null);
  };

  return (
    <>
      <div className={cn('grid gap-3 sm:gap-4', preview
        ? 'grid-cols-2 lg:grid-cols-4'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3')}>
        {items.slice(0, preview ? 5 : items.length).map((item, i) => (
          <button
            key={i}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setLightboxIndex(i);
              dialog.current?.showModal();
            }}
            className={cn(
              'group relative overflow-hidden rounded-xl bg-secondary',
              preview && i === 0 ? 'col-span-2 aspect-video lg:row-span-2 lg:aspect-auto' : 'aspect-video'
            )}
            aria-label={`Enlarge photo of ${item.alt}`}
          >
            <Image
              src={preview && i === 0 ? item.src : item.thumbnail ?? item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/30 group-hover:opacity-100">
              <ZoomIn className="h-6 w-6 text-white" />
            </div>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Image gallery"
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-black/95 p-0 text-white backdrop:bg-black/95"
        onClose={() => {
          setLightboxIndex(null);
          trigger.current?.focus();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') next();
          if (event.key === 'ArrowLeft') prev();
        }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {lightboxIndex !== null && (
          <div className="relative flex h-full items-center justify-center" onClick={close}>
            {/* Close */}
            <button
              autoFocus
              onClick={close}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-white"
              aria-label="Close gallery"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center text-white/80 transition-colors hover:text-white"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative h-full w-full p-16"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={items[lightboxIndex].src}
                alt={items[lightboxIndex].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center text-white/80 transition-colors hover:text-white"
              aria-label="Next image"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80" aria-live="polite">
              {lightboxIndex + 1} / {items.length}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
