import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MetricsBars } from '@/components/metrics-bars';
import { SystemDiagram } from '@/components/system-diagram';
import { projects } from '@/lib/projects';

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  return {
    title: project.title,
    description: project.impact
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const index = projects.findIndex((project) => project.slug === params.slug);
  if (index < 0) notFound();

  const project = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article className="space-y-10">
      <header className="rounded-2xl border border-white/10 bg-white/5 p-8">
        <p className="text-sm text-cyan-300">{project.type}</p>
        <h1 className="mt-2 text-4xl font-bold">{project.title}</h1>
        <p className="mt-2 text-slate-300">Role: {project.role}</p>
        <p className="mt-4 text-slate-300">{project.impact}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200">{item}</span>)}
        </div>
      </header>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold">Problem</h2>
            <p className="text-slate-300">{project.problem}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Approach</h2>
            <p className="text-slate-300">{project.approach}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Architecture</h2>
            <p className="mb-3 text-slate-300">{project.architecture}</p>
            <SystemDiagram />
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold">Results</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">
              {project.results.map((result) => <li key={result}>{result}</li>)}
            </ul>
          </div>
          <MetricsBars metrics={[{ label: 'Performance gain', value: 88 }, { label: 'Reliability', value: 96 }, { label: 'Developer velocity', value: 82 }]} />
          <div>
            <h2 className="text-2xl font-semibold">Lessons</h2>
            <p className="text-slate-300">{project.lessons}</p>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6">
        <Link href="/projects" className="text-cyan-300 hover:text-cyan-200">← Back to projects</Link>
        <div className="flex gap-4">
          {prev && <Link href={`/projects/${prev.slug}`} className="text-slate-300 hover:text-white">← {prev.title}</Link>}
          {next && <Link href={`/projects/${next.slug}`} className="text-slate-300 hover:text-white">{next.title} →</Link>}
        </div>
      </footer>
    </article>
  );
}
