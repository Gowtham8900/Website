import type { Metadata } from 'next';
import { Button } from '@/components/button';
import { CountUp } from '@/components/count-up';
import { OrbitBadges } from '@/components/orbit-badges';
import { RevealSection } from '@/components/reveal-section';
import { TiltCard } from '@/components/tilt-card';
import { projects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Home',
  description: 'Futuristic portfolio homepage for Gowtham, software engineer in .NET, React, and Azure.'
};

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <div className="space-y-16">
      <section id="top" className="relative overflow-hidden rounded-3xl border border-white/10 bg-hero-grid bg-[size:40px_40px] p-8 sm:p-12">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-teal-400/10" />
        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Software Engineer Portfolio</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-6xl">Gowtham</h1>
            <p className="mt-3 text-xl text-slate-200">Software Engineer • .NET • React • Azure</p>
            <p className="mt-5 max-w-xl text-slate-300">I design and deliver reliable, scalable products with premium UX and measurable business impact.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/projects">View Projects</Button>
              <Button href="/contact" variant="ghost">Contact</Button>
            </div>
          </div>
          <OrbitBadges />
        </div>
      </section>

      <RevealSection className="grid gap-4 sm:grid-cols-3">
        <CountUp value={7} label="Years Experience" />
        <CountUp value={30} label="Projects Delivered" />
        <CountUp value={12} label="Core Specialties" />
      </RevealSection>

      <RevealSection id="projects" className="space-y-6">
        <h2 className="text-3xl font-semibold">Featured Projects</h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((project) => (
            <TiltCard
              key={project.slug}
              title={project.title}
              description={project.impact}
              tags={project.stack.slice(0, 3)}
              href={`/projects/${project.slug}`}
            />
          ))}
        </div>
      </RevealSection>

      <RevealSection className="rounded-2xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-3xl font-semibold">Timeline Preview</h2>
        <ol className="mt-5 space-y-3 text-slate-300">
          <li>2024 — Architected observability platform with OpenTelemetry and SLO dashboards.</li>
          <li>2023 — Delivered rules engine and policy automation framework.</li>
          <li>2022 — Led integration modernization with event-driven workflows.</li>
        </ol>
      </RevealSection>

      <RevealSection className="rounded-2xl border border-cyan-300/30 bg-gradient-to-r from-blue-500/10 to-teal-400/10 p-8 text-center">
        <h2 className="text-3xl font-semibold">Let’s build your next flagship product.</h2>
        <p className="mt-2 text-slate-300">Available for impactful engineering and product collaborations.</p>
        <div className="mt-6">
          <Button href="/contact">Start a Conversation</Button>
        </div>
      </RevealSection>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Gowtham',
            jobTitle: 'Software Engineer',
            sameAs: ['https://github.com/', 'https://www.linkedin.com/'],
            knowsAbout: ['.NET', 'React', 'Azure', 'TypeScript']
          })
        }}
      />
    </div>
  );
}
