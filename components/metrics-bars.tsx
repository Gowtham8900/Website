'use client';

import { motion } from 'framer-motion';

export function MetricsBars({ metrics }: { metrics: Array<{ label: string; value: number }> }) {
  return (
    <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5">
      {metrics.map((metric) => (
        <div key={metric.label}>
          <div className="mb-1 flex justify-between text-sm text-slate-200">
            <span>{metric.label}</span>
            <span>{metric.value}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-teal-300"
              initial={{ width: 0 }}
              whileInView={{ width: `${metric.value}%` }}
              viewport={{ once: true }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
