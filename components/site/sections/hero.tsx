'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEstimateModal } from '@/components/site/estimate-modal-provider';
import { HeroHeadline } from './hero-headline';

export function HeroSection() {
  const { openModal } = useEstimateModal();
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 768px)');
    let visible = false;
    let playbackReady = false;
    const updatePlayback = () => {
      if (!playbackReady || !visible || preference.matches || document.hidden) {
        element.pause();
        return;
      }
      const source = desktop.matches
        ? '/images/factory-hero-1080.mp4'
        : '/images/factory-hero-mobile.mp4';
      if (element.getAttribute('src') !== source) element.src = source;
      void element.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(element);
    const timer = window.setTimeout(() => {
      playbackReady = true;
      updatePlayback();
    }, 1100);
    preference.addEventListener('change', updatePlayback);
    desktop.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      preference.removeEventListener('change', updatePlayback);
      desktop.removeEventListener('change', updatePlayback);
      document.removeEventListener('visibilitychange', updatePlayback);
    };
  }, []);

  return (
    <section id="home-hero" className="relative isolate grid bg-charcoal pb-7 pt-24 md:min-h-[100svh] md:place-items-center md:overflow-hidden md:bg-black md:pb-12">
      <div className="order-2 mx-5 mt-7 aspect-video overflow-hidden rounded-xl border border-white/15 bg-charcoal md:absolute md:inset-0 md:-z-20 md:m-0 md:aspect-auto md:rounded-none md:border-0">
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          poster="/images/factory-hero-poster.webp"
          className="block h-full w-full object-contain md:object-cover"
          aria-hidden="true"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-black/55 md:block" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-[radial-gradient(ellipse_at_center,rgba(4,18,24,0.9)_0%,rgba(4,18,24,0.68)_42%,transparent_78%)] md:block"
      />
      <div className="container-wide text-center">
        <HeroHeadline />
        <h1 className="mx-auto mt-5 text-base font-medium text-white sm:text-lg">
          Home interiors and CNC cutting in Killipalam, near Chalai Market, Trivandrum
        </h1>
        <Button
          type="button"
          onClick={openModal}
          className="mt-8 h-14 gap-3 rounded-sm border border-white/30 bg-teal px-7 text-base font-bold text-white shadow-xl hover:bg-primary-dark focus-visible:ring-white sm:px-9"
        >
          Get a Free Estimate <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
