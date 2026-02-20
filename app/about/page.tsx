import type { Metadata } from 'next';
import { RevealSection } from '@/components/reveal-section';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Gowtham: strengths, timeline, and current focus.'
};

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl font-bold">About</h1>
        <p className="mt-3 max-w-3xl text-slate-300">I’m Gowtham, a product-focused engineer building dependable systems and polished digital experiences at the intersection of .NET, React, and Azure.</p>
      </header>

      <RevealSection className="grid gap-4 md:grid-cols-3">
        {[
          ['Backend Systems', '95%'],
          ['Frontend Architecture', '90%'],
          ['Cloud & DevOps', '88%']
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-300">{label}</p>
            <p className="text-2xl font-semibold text-cyan-200">{value}</p>
          </div>
        ))}
      </RevealSection>

      <RevealSection className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-2xl font-semibold">Timeline</h2>
        <div className="mt-4 space-y-4 border-l border-cyan-300/30 pl-4">
          <div><p className="font-medium">2024 — Senior Engineer</p><p className="text-slate-300">Scaled observability and resilient event-based architecture.</p></div>
          <div><p className="font-medium">2023 — Product Platform</p><p className="text-slate-300">Delivered rules engine and fee orchestration platform.</p></div>
          <div><p className="font-medium">2022 — Integration Modernization</p><p className="text-slate-300">Built secure and reliable cloud-native integration pipelines.</p></div>
        </div>
      </RevealSection>

      <RevealSection className="rounded-2xl border border-teal-300/20 bg-gradient-to-r from-blue-500/10 to-teal-400/10 p-6">
        <h2 className="text-2xl font-semibold">Now</h2>
        <p className="mt-2 text-slate-300">Currently focused on high-performance SaaS architecture, observability-first platforms, and delightful developer experiences.</p>
      </RevealSection>
    </div>
  );
}
