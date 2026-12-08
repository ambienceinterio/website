'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal } from '@/components/site/reveal';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import { cn } from '@/lib/utils';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const total = testimonials.length;

  const paginate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setIndex((prev) => (prev + newDirection + total) % total);
    },
    [total]
  );

  // Auto-slide every 5.5 seconds, paused when hovering
  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      paginate(1);
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, paginate]);

  const current = testimonials[index];

  return (
    <section className="border-b border-border bg-secondary/20 py-20 sm:py-28">
      <div className="container-wide">
        <Reveal>
          <p className="eyebrow">Testimonials</p>
          <h2 className="heading-lg mt-3">What Our Clients Say</h2>
        </Reveal>

        <div
          className="mt-12 max-w-4xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative min-h-[260px] border border-border bg-white p-8 sm:p-12 transition-all">
            <Quote
              className="absolute right-8 top-8 h-12 w-12 text-border/60 pointer-events-none"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-lg leading-relaxed text-foreground sm:text-xl font-normal max-w-2xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div className="mt-8 border-t border-border/50 pt-6">
                  <p className="font-semibold tracking-tight text-foreground">
                    {current.name}
                  </p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {current.role}
                  </p>
                  {current.isPlaceholder && (
                    <p className="mt-2 text-xs text-muted-foreground/40 font-mono">
                      [Placeholder testimonial — to be updated with client verification]
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls: Pagination Indicators + Prev/Next buttons */}
          <div className="mt-6 flex items-center justify-between">
            {/* Pagination Indicators */}
            <div className="flex items-center gap-2.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={cn(
                    'h-1.5 transition-all duration-300 rounded-full',
                    i === index
                      ? 'w-8 bg-teal'
                      : 'w-2 bg-foreground/20 hover:bg-foreground/40'
                  )}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => paginate(-1)}
                className="flex h-10 w-10 items-center justify-center border border-border bg-white text-foreground/80 transition-colors hover:border-foreground/40 hover:bg-secondary hover:text-foreground active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => paginate(1)}
                className="flex h-10 w-10 items-center justify-center border border-border bg-white text-foreground/80 transition-colors hover:border-foreground/40 hover:bg-secondary hover:text-foreground active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
