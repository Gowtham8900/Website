'use client';

import { motion } from 'framer-motion';

const tech = ['React', '.NET', 'Azure', 'TypeScript', 'Service Bus', 'OpenTelemetry'];

export function OrbitBadges() {
  return (
    <div className="relative mx-auto mt-10 h-64 w-64">
      <div className="absolute inset-8 rounded-full border border-cyan-300/20" />
      <div className="absolute inset-0 rounded-full border border-blue-400/20" />
      {tech.map((item, idx) => {
        const angle = (idx / tech.length) * Math.PI * 2;
        const x = Math.cos(angle) * 110;
        const y = Math.sin(angle) * 110;
        return (
          <motion.div
            key={item}
            className="absolute left-1/2 top-1/2 rounded-full border border-white/20 bg-slate-900/70 px-3 py-1 text-xs text-cyan-100"
            animate={{ x: [x, x * 1.05, x], y: [y, y * 1.05, y] }}
            transition={{ duration: 5 + idx * 0.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ translateX: '-50%', translateY: '-50%' }}
          >
            {item}
          </motion.div>
        );
      })}
    </div>
  );
}
