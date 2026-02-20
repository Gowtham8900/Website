'use client';

import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';

export function CountUp({ value, label }: { value: number; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.7 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.floor(latest));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration: 1.2, ease: 'easeOut' });
    return () => controls.stop();
  }, [count, inView, value]);

  return (
    <div ref={ref} className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
      <motion.div className="text-2xl font-bold text-white">{rounded}</motion.div>
      <p className="text-sm text-slate-300">{label}</p>
    </div>
  );
}
