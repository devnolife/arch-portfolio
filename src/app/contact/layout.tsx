import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with devnolife — send a message via the terminal-style contact form.',
  openGraph: {
    title: 'Contact — devnolife',
    description: 'Send a message to devnolife. Developer & Dosen contact form.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
