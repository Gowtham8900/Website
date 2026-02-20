import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Gowtham for software engineering and product delivery collaborations.'
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
