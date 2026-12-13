import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, Cairo } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/site';

const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const ar = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-ar', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Automation & Networking, Cairo & Dubai`,
    template: `%s | ${SITE.name}`,
  },
  description:
    'The MultiOne is the one stop shop for automation and networking: smart homes, smart offices and commercial networks in Cairo and Dubai.',
  applicationName: SITE.name,
  keywords: ['KNX', 'smart home', 'smart office', 'ELV', 'home automation', 'Cairo', 'Dubai', 'ملتي وان', 'بيت ذكي'],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true, address: true },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f8fc' },
    { media: '(prefers-color-scheme: dark)', color: '#051523' },
  ],
};

/**
 * Runs before first paint: sets direction for /ar routes and marks the document as
 * scripted, which is what enables the scroll-reveal animation. Without JS every
 * section stays visible instead of rendering blank.
 */
const bootScript = `(function(){var d=document.documentElement;var ar=/^\\/ar(\\/|$)/.test(location.pathname);d.lang=ar?'ar':'en';d.dir=ar?'rtl':'ltr';d.classList.add('js');})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={`${display.variable} ${body.variable} ${ar.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
