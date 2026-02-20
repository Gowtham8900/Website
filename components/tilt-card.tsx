'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Chip } from './chip';

type Props = {
  title: string;
  description: string;
  tags: string[];
  href: string;
};

export function TiltCard({ title, description, tags, href }: Props) {
  const reduce = useReducedMotion();
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  return (
    <motion.article
      onMouseMove={(e) => {
        if (reduce) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
        const y = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        setRotate({ x, y });
      }}
      onMouseLeave={() => setRotate({ x: 0, y: 0 })}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: 'spring', stiffness: 180, damping: 18 }}
      style={{ transformStyle: 'preserve-3d' }}
      className="group rounded-2xl border border-white/10 bg-panel p-6 backdrop-blur-xl transition-all hover:border-cyan-300/50 hover:shadow-glow"
    >
      <div className="mb-4 flex flex-wrap gap-2">{tags.map((tag) => <Chip key={tag} label={tag} />)}</div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-300">{description}</p>
      <Link href={href} className="mt-5 inline-flex text-sm font-medium text-cyan-300 transition group-hover:translate-x-1">
        Case study →
      </Link>
    </motion.article>
  );
}
