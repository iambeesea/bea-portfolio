import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif } from 'next/font/google';
import { HireBar } from '@/components/site/HireBar';
import { RevealObserver } from '@/components/site/RevealObserver';
import { site } from '@/lib/site';
import './globals.css';

// Self-hosted at build time: no request to Google when the page loads.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
// One italic serif for the accent word in a few headlines.
const accent = Instrument_Serif({ weight: '400', style: 'italic', subsets: ['latin'], variable: '--font-accent', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: `${site.name} — Portfolio`,
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  keywords: [
    'Beatrice Capule',
    'AI-first software developer',
    'AI developer',
    'internal tools developer',
    'AI automation specialist',
    'Shopify developer',
    'DTC funnels',
    'tech operations',
    'full-stack web developer',
    'Next.js developer',
    'React developer',
    'AI video creator',
    'UI/UX designer',
    'CRM developer',
    'GoHighLevel integration',
    'business automation developer',
    'Philippines',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: `${site.name} — Portfolio`,
    title: site.title,
    description: site.description,
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: site.themeColor,
};

// Marks that scripting is available before first paint, so reveal animations can
// start hidden without ever hiding content from visitors who have it turned off.
const jsScript = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${accent.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsScript }} />
      </head>
      <body>
        {children}
        <HireBar />
        <RevealObserver />
      </body>
    </html>
  );
}
