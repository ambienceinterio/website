'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { DynamicImage } from '@/components/site/dynamic-image';

const capabilities = [
  {
    num: '01',
    name: 'Non-Metal CNC Router Cutting',
    description:
      'Precision routing for MDF, plywood, acrylic and compatible sheet materials. From decorative patterns to structural profiles.',
    image: '/images/cnc-router-factory-floor.png',
  },
  {
    num: '02',
    name: 'Metal Fiber Laser Cutting',
    description:
      'Clean, accurate laser cutting for metal components and custom fabrication across a range of thicknesses and profiles.',
    image: '/images/metal-fiber-laser-sparks.png',
    position: 'object-[40%_65%]',
  },
  {
    num: '03',
    name: 'Panel Sheet Cutting',
    description:
      'Accurate cutting to specified dimensions and cutting lists, reducing waste and improving assembly fit.',
    image: '/images/panel-sheet-cutting-workshop.png',
    position: 'object-[32%_40%]',
  },
  {
    num: '04',
    name: 'Edge Banding',
    description:
      'We apply and trim edge banding for flush corners and a clean, durable finish on exposed panel edges.',
    image: '/images/edge-banding-machine.png',
    position: 'object-[58%_55%]',
  },
  {
    num: '05',
    name: 'Mica Lamination / Pressing',
    description:
      'Controlled lamination and pressing for consistent adhesion and smooth surface finishes across components.',
    image: '/images/mica-lamination-cold-press.png',
    position: 'object-[54%_58%]',
  },
  {
    num: '06',
    name: 'Panelsaw Sheet Cutting',
    description:
      'We use a sliding table saw to cut plywood and MDF to your cutting list, giving cabinet panels, shelves and wardrobe doors clean, square edges.',
    image: '/images/panelsaw-sheet-cutting.png',
    position: 'object-[54%_center]',
  },
];

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const photoOffset = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);
  const firstBoundary = 1 / capabilities.length;
  const wipeStart = firstBoundary - 0.025;
  const wipeEnd = firstBoundary + 0.025;
  const wipeClip = useTransform(scrollYProgress, [wipeStart, wipeEnd], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)']);
  const wipeLinePosition = useTransform(scrollYProgress, [wipeStart, wipeEnd], ['0%', '100%']);
  const wipeLineOpacity = useTransform(scrollYProgress, [wipeStart, wipeStart + 0.006, wipeEnd - 0.006, wipeEnd], [0, 0.85, 0.85, 0]);
  const selected = capabilities[active];
  const opening = active < 2;

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const scene = Math.floor(progress * capabilities.length);
    setActive(Math.max(0, Math.min(scene, capabilities.length - 1)));
  });

  return (
    <section ref={sectionRef} aria-label="Factory capabilities" className="border-b border-border motion-safe:min-h-[352svh] motion-safe:[@media(pointer:coarse)]:min-h-[292svh]">
      <div className="sticky top-0 isolate h-[100svh] overflow-hidden bg-charcoal text-white motion-reduce:hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <AnimatePresence initial={false}>
            <motion.div
              key={opening ? 'opening' : selected.num}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute -inset-y-[4%] inset-x-0"
              style={{ y: photoOffset }}
            >
              <DynamicImage
                src={opening ? capabilities[0].image : selected.image}
                alt=""
                fill
                sizes="100vw"
                className="h-full w-full"
                imgClassName={opening ? 'object-[60%_center]' : selected.position ?? 'object-[60%_center]'}
              />
              {opening && (
                <>
                  <motion.div className="absolute inset-0" style={{ clipPath: wipeClip }}>
                    <DynamicImage
                      src={capabilities[1].image}
                      alt=""
                      fill
                      sizes="100vw"
                      className="h-full w-full"
                      imgClassName={capabilities[1].position}
                    />
                  </motion.div>
                  <motion.div
                    className="absolute inset-y-0 w-px bg-teal-200"
                    style={{ left: wipeLinePosition, opacity: wipeLineOpacity }}
                  />
                </>
              )}
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/10 lg:via-black/20 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 to-transparent lg:hidden" />
        </div>

        <div className="container-wide grid h-full grid-rows-[minmax(0,1fr)_auto] gap-5 pb-12 sm:pb-14 lg:gap-7 lg:pb-[clamp(1.75rem,6svh,4rem)]">
          <div className="self-end">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-200">Factory Capabilities</h2>
            <div className="relative mt-3 grid min-h-36 sm:min-h-40 lg:min-h-[8rem]">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={selected.num}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="grid w-full content-start gap-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end lg:gap-10 xl:gap-16"
                >
                  <h3 className="max-w-[20ch] text-balance text-[clamp(1.85rem,4.2vw,4rem)] font-semibold leading-[1.04] tracking-[-0.04em] lg:text-[clamp(3.25rem,5.2vw,4.75rem)]">
                    {selected.name}
                  </h3>
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36, delay: 0.08 }}
                    className="max-w-[43ch] text-sm leading-relaxed text-white/90 sm:text-base lg:mb-1 lg:justify-self-end lg:border-l lg:border-white/35 lg:pl-5"
                  >
                    {selected.description}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div>
            <div aria-hidden="true" className="flex items-center gap-4">
              <span className="text-xs font-semibold tabular-nums text-teal-200">
                {selected.num} / {String(capabilities.length).padStart(2, '0')}
              </span>
              <div className="relative h-px flex-1 bg-white/35">
                <motion.div style={{ scaleX: scrollYProgress }} className="absolute inset-0 origin-left bg-teal-200" />
              </div>
            </div>
            <p className="mt-3 hidden text-xs font-medium text-white/75 [@media(pointer:coarse)]:block">
              Swipe up to explore
            </p>
          </div>
        </div>
      </div>

      <div className="container-wide hidden py-16 motion-reduce:block">
        <p className="eyebrow">Factory Capabilities</p>
        <h2 className="heading-lg mt-3">From cutting to final fit.</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <li key={capability.num} className="border-t border-border pt-4">
              <h3 className="text-lg font-semibold">{capability.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{capability.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
