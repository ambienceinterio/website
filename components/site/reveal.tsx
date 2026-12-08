'use client';

import { motion, useInView, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  startOpacity?: number;
  once?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  startOpacity,
  once = true,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: '-80px' });
  const revealed = inView || reduceMotion;

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { y, opacity: startOpacity }}
      animate={{ y: revealed ? 0 : y, opacity: startOpacity === undefined ? undefined : revealed ? 1 : startOpacity }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
