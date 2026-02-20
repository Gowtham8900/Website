import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 py-8 text-center text-sm text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Gowtham. Crafted with motion and intent.</p>
        <div className="flex gap-4">
          <Link href="/resume" className="hover:text-cyan-300">Resume</Link>
          <Link href="/contact" className="hover:text-cyan-300">Contact</Link>
        </div>
      </div>
      <p className="mt-2 text-xs text-slate-500">Built with Next.js + Tailwind + Framer Motion</p>
    </footer>
  );
}
