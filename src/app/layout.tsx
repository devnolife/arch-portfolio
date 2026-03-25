import type { Metadata } from 'next';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import Shell from '@/components/layout/Shell';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'devnolife — Arch Portfolio',
    template: '%s | devnolife',
  },
  description:
    'An Arch Linux–inspired developer portfolio built with Next.js. Full-stack developer, Dosen at Universitas Muhammadiyah Makassar.',
  metadataBase: new URL('https://devnolife.site'),
  icons: { icon: '/icon.svg' },
  openGraph: {
    title: 'devnolife — Arch Portfolio',
    description: 'Full-stack developer & Dosen. Arch Linux–inspired portfolio powered by Next.js.',
    url: 'https://devnolife.site',
    siteName: 'devnolife',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'devnolife — Arch Portfolio',
    description: 'Full-stack developer & Dosen. Arch Linux–inspired portfolio.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${jetbrainsMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full" suppressHydrationWarning>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
