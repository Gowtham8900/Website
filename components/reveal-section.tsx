'use client';

import { motion } from 'framer-motion';
import { ComponentProps } from 'react';

type Props = {
  children: React.ReactNode;
  className?: string;
} & ComponentProps<'section'>;

export function RevealSection({ children, className = '', ...props }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
}
