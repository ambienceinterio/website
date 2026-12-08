'use client';

import { useEffect, useState } from 'react';
import styles from './hero-headline.module.css';

const phrases = [
  'for Interiors.',
  'for Commercial Spaces.',
  'for Architecture.',
  'for Modern Living.',
  'for Every Detail.',
  'for Possibilities.',
];

export function HeroHeadline() {
  const [phrase, setPhrase] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Keep the first client render identical to the server-rendered headline.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;

    function updateTimer() {
      window.clearInterval(timer);
      if (preference.matches) {
        setPhrase(0);
      } else if (!document.hidden) {
        timer = window.setInterval(() => {
          setPhrase((current) => (current + 1) % phrases.length);
        }, 4200);
      }
    }

    updateTimer();
    preference.addEventListener('change', updateTimer);
    document.addEventListener('visibilitychange', updateTimer);

    return () => {
      window.clearInterval(timer);
      preference.removeEventListener('change', updateTimer);
      document.removeEventListener('visibilitychange', updateTimer);
    };
  }, []);

  return (
    <div className={styles.heading}>
      <h1>
        Precision Built{' '}
        {mounted && <span className="sr-only"> for Interiors.</span>}
        <span className={styles.phrases} aria-hidden={mounted || undefined}>
          {(mounted ? phrases : [phrases[0]]).map((text, index) => (
            <span key={text} className={index === phrase ? styles.current : undefined}>
              {text}
            </span>
          ))}
        </span>
      </h1>
    </div>
  );
}
