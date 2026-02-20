import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AnimatedBackground } from '@/components/animated-background';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { PageTransition } from '@/components/page-transition';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://example.vercel.app'),
  title: {
    default: 'Gowtham | Futuristic Software Engineer Portfolio',
    template: '%s | Gowtham'
  },
  description: 'Software Engineer • .NET • React • Azure. Premium interactive portfolio and case studies.',
  openGraph: {
    title: 'Gowtham Portfolio',
    description: 'Futuristic portfolio showcasing projects, architecture decisions, and impact.',
    type: 'website',
    url: 'https://example.vercel.app'
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <AnimatedBackground />
        <Navbar />
        <main className="mx-auto min-h-screen max-w-6xl px-4 py-8">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
