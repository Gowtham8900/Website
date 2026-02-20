'use client';

import { useMemo, useState } from 'react';
import { projectTypes, projects } from '@/lib/projects';
import { TiltCard } from '@/components/tilt-card';

export function ProjectsGrid() {
  const [active, setActive] = useState<(typeof projectTypes)[number]>('All');

  const filtered = useMemo(() => {
    if (active === 'All') return projects;
    return projects.filter((project) => project.type === active);
  }, [active]);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {projectTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setActive(type)}
            className={`rounded-full border px-4 py-2 text-sm transition ${active === type ? 'border-cyan-300 bg-cyan-400/10 text-cyan-100' : 'border-white/15 text-slate-300 hover:border-white/40'}`}
          >
            {type}
          </button>
        ))}
      </div>
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project) => (
          <TiltCard key={project.slug} title={project.title} description={project.impact} tags={project.stack.slice(0, 3)} href={`/projects/${project.slug}`} />
        ))}
      </section>
      {filtered.length === 0 && <p className="text-slate-400">No projects in this category yet.</p>}
    </>
  );
}
