import type { MetadataRoute } from 'next';
import { SITE, asset } from '@/lib/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — Automation & Networking`,
    short_name: SITE.name,
    description: 'Automation and networking for residential and commercial clients, Cairo and Dubai.',
    start_url: '/',
    display: 'standalone',
    background_color: '#051523',
    theme_color: '#051523',
    icons: [
      { src: asset('/icon.png'), sizes: '512x512', type: 'image/png' },
      { src: asset('/icon.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
