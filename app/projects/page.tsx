import type { Metadata } from 'next';
import { ProjectsGrid } from '@/components/projects-grid';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Case studies spanning .NET, React, Azure, and observability engineering.'
};

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold">Projects</h1>
        <p className="mt-2 text-slate-300">Filter by category and dive into case studies.</p>
      </header>
      <ProjectsGrid />
    </div>
  );
}
