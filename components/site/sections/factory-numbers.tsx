
'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { CalendarClock, ClipboardCheck, ShieldCheck, Users } from 'lucide-react';

const metrics = [
  { label: 'Happy Customers', value: 5000, suffix: '+', icon: Users },
  { label: 'Projects Delivered', value: 2000, suffix: '+', icon: ClipboardCheck },
  { label: 'Average Completion', value: 40, suffix: ' Days', icon: CalendarClock },
  { label: 'Warranty', value: 10, suffix: ' Years', icon: ShieldCheck },
];

const formatNumber = new Intl.NumberFormat('en-US');

export function FactoryNumbersSection() {
  const cards = useRef<HTMLDListElement>(null);
  const inView = useInView(cards, { once: true, amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const counter = animate(0, 1, {
      duration: 1.35,
      ease: 'easeOut',
      onUpdate: setProgress,
    });

    return () => counter.stop();
  }, [inView, reduceMotion]);

  const visibleProgress = reduceMotion ? 1 : progress;

  return (
    <section aria-labelledby="factory-numbers" className="border-b border-border bg-white py-14 sm:py-20">
      <div className="container-wide grid items-start gap-7 sm:gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 xl:grid-cols-2">
        <h2 id="factory-numbers" className="heading-lg text-balance">
          Numbers That Matter
        </h2>

        <dl ref={cards} className="grid grid-cols-2 gap-3 sm:gap-4">
          {metrics.map(({ label, value, suffix, icon: Icon }) => (
            <div key={label} className="relative flex min-w-0 flex-col justify-end rounded-xl border border-border bg-white px-4 pb-5 pt-16 sm:px-6 sm:pb-6 sm:pt-[4.5rem]">
              <dt className="order-2 mt-2 text-xs font-medium leading-snug text-brand-ink sm:text-sm">
                <span aria-hidden="true" className="absolute left-4 top-4 grid h-8 w-8 place-items-center rounded-lg bg-brand-wash text-brand-blue sm:left-6 sm:top-5 sm:h-9 sm:w-9">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                {label}
              </dt>
              <dd className="order-1 whitespace-nowrap text-[clamp(1.65rem,5vw,3rem)] font-semibold leading-none tabular-nums tracking-tight text-brand-ink">
                <span aria-hidden="true">
                  {formatNumber.format(Math.round(value * visibleProgress))}
                  <span className={suffix === '+' ? 'text-brand-blue' : 'text-[0.47em] font-medium tracking-normal text-brand-blue'}>
                    {suffix}
                  </span>
                </span>
                <span className="sr-only">{formatNumber.format(value)}{suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

