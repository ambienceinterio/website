'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { GoogleProfiles, profiles } from '@/components/site/google-profiles';
import imported from '@/data/google-reviews.json';

type Review = {
  profile: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

const reviews: Review[] = imported;

export function ClientFeedbackSection() {
  const track = useRef<HTMLDivElement>(null);
  const inView = useInView(track, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [held, setHeld] = useState(false);
  const [slide, setSlide] = useState({ index: 0, previous: -1 });
  const count = reviews.length;

  useEffect(() => {
    if (held || !inView || count < 2) return;
    const timer = window.setTimeout(() => {
      setSlide(({ index }) => ({ index: (index + 1) % count, previous: index }));
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [held, inView, slide.index, count]);

  return (
    <section id="reviews" aria-labelledby="client-feedback-title" className="bg-charcoal py-16 text-white sm:py-24">
      <div className="container-wide max-w-5xl text-center">
        <h2 id="client-feedback-title" className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
          What Our Clients Say
        </h2>
        <div aria-hidden="true" className="mx-auto mb-9 mt-4 h-1 w-12 rounded-full bg-gold" />
        <GoogleProfiles />
        {reviews.length > 0 && (
          <div role="region" aria-roledescription="carousel" aria-label="Google reviews" className="mt-8">
            <div ref={track} className="grid select-none overflow-hidden rounded-2xl bg-white text-charcoal"
              tabIndex={0} role="group" aria-label="Hold down the pointer or space bar to pause reviews"
              onPointerDown={event => {
                if (!event.isPrimary || event.button !== 0) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                setHeld(true);
              }}
              onPointerUp={() => setHeld(false)}
              onLostPointerCapture={() => setHeld(false)}
              onPointerCancel={() => setHeld(false)}
              onKeyDown={event => {
                if (event.key === ' ') {
                  event.preventDefault();
                  setHeld(true);
                }
              }}
              onKeyUp={event => { if (event.key === ' ') setHeld(false); }}
              onBlur={() => setHeld(false)}>
              {reviews.map((review, i) => {
                const active = i === slide.index;
                const outgoing = i === slide.previous;
                const animation = slide.previous < 0 || reduced || (!active && !outgoing)
                  ? undefined
                  : active ? 'review-enter-right' : 'review-exit-right';
                const profile = profiles.find(p => p.id === review.profile);
                return (
                  <article key={i} aria-hidden={!active} aria-label={`Review ${i + 1} of ${count}`}
                    style={{
                      visibility: active || (outgoing && animation) ? 'visible' : 'hidden',
                      animationName: animation,
                      animationPlayState: held ? 'paused' : 'running',
                    }}
                    className="review-panel col-start-1 row-start-1 flex min-w-0 flex-col items-center justify-center px-5 py-8 [overflow-wrap:anywhere] sm:px-12 sm:py-10">
                    <p className="font-semibold">{review.author}</p>
                    <div className="my-2 flex items-center gap-3">
                      <span className="text-lg tracking-widest text-amber-700" aria-label={review.rating + ' out of 5 stars'}>
                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                      </span>
                      {review.date && <time className="text-xs text-muted-foreground">{review.date}</time>}
                    </div>
                    {review.comment && <blockquote className="mt-2 max-w-3xl whitespace-pre-line text-base leading-relaxed sm:text-lg">{review.comment}</blockquote>}
                    {review.comment?.includes("Eanchakkal") && <p className="mt-2 text-sm">Our factory is now in Killipalam near Chalai Market.</p>}
                    <p className="mt-4 text-xs font-medium text-muted-foreground">
                      {profile ? 'Google · ' + profile.name : 'Google review'}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
