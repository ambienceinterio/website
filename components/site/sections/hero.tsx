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
    let visible = false;
    let playbackReady = false;
    const updatePlayback = () => {
      if (!playbackReady || !visible || preference.matches || document.hidden) element.pause();
      else void element.play().catch(() => {});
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
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      preference.removeEventListener('change', updatePlayback);
      document.removeEventListener('visibilitychange', updatePlayback);
    };
  }, []);

  return (
    <section id="home-hero" className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden bg-black pb-12 pt-24">
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        poster="/images/factory-hero-poster.webp"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        aria-hidden="true"
      >
        <source src="/images/factory-hero-1080.mp4" type="video/mp4" />
      </video>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/55" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(4,18,24,0.9)_0%,rgba(4,18,24,0.68)_42%,transparent_78%)]"
      />
      <div className="container-wide text-center">
        <HeroHeadline />
        <p className="mx-auto mt-5 text-base font-medium text-white sm:text-lg">
          Custom interior manufacturing in Thiruvananthapuram.
        </p>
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
