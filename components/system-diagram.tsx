'use client';

import { motion } from 'framer-motion';

export function SystemDiagram() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <svg viewBox="0 0 600 180" className="w-full" role="img" aria-label="System architecture diagram">
        {[
          { x: 30, y: 70, label: 'Client' },
          { x: 220, y: 70, label: 'API' },
          { x: 390, y: 30, label: 'Worker' },
          { x: 390, y: 110, label: 'Queue' },
          { x: 520, y: 70, label: 'Storage' }
        ].map((n) => (
          <g key={n.label}>
            <rect x={n.x} y={n.y} width="90" height="40" rx="10" fill="rgba(14, 165, 233, .18)" stroke="rgba(125, 211, 252, .7)" />
            <text x={n.x + 45} y={n.y + 25} textAnchor="middle" fill="#bae6fd" fontSize="12">{n.label}</text>
          </g>
        ))}
        {[
          [120, 90, 220, 90],
          [310, 90, 390, 50],
          [310, 90, 390, 130],
          [480, 50, 520, 90],
          [480, 130, 520, 90]
        ].map((line, i) => (
          <motion.line
            key={i}
            x1={line[0]}
            y1={line[1]}
            x2={line[2]}
            y2={line[3]}
            stroke="rgba(45,212,191,.7)"
            strokeWidth="2"
            strokeDasharray="8 6"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.7 }}
          />
        ))}
      </svg>
    </div>
  );
}
