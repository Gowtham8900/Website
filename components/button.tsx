import Link from 'next/link';
import { cn } from '@/lib/utils';

type Props = {
  href: string;
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
};

export function Button({ href, variant = 'primary', children }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300',
        variant === 'primary'
          ? 'bg-gradient-to-r from-blue-500 via-violet-500 to-teal-400 text-white shadow-glow hover:scale-[1.03] hover:shadow-glow-soft'
          : 'border border-white/20 bg-white/5 text-white hover:border-cyan-300/50 hover:bg-white/10'
      )}
    >
      {children}
    </Link>
  );
}
