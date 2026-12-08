'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Reveal } from '@/components/site/reveal';

const stats = [
  { suffix: '+', label: 'Happy Customers', display: 'XX' },
  { suffix: '+', label: 'Projects Delivered', display: 'XX' },
  { suffix: '', label: 'Average Completion', display: 'XX' },
  { suffix: '', label: 'Years of Experience', display: 'XX' },
];

export function NumbersSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="border-b border-border bg-white py-20 sm:py-28" ref={ref}>
      <div className="container-wide">
        <Reveal>
          <p className="eyebrow">Numbers That Matter</p>
          <h2 className="heading-lg mt-3">By the Numbers</h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className="bg-white p-8 text-center sm:p-10">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.6 }}
                  className="text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl lg:text-6xl"
                >
                  {stat.display}
                  {stat.suffix}
                </motion.p>
                <p className="mt-3 text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.4}>
          <p className="mt-6 text-xs text-muted-foreground/50">
            Placeholder values — replace with verified figures before launch.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
