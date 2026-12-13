import type { MetadataRoute } from 'next';
import { SITE, localePath } from '@/lib/site';

const PATHS = ['/', '/about', '/services', '/smart-home', '/smart-office', '/contact', '/privacy-policy', '/terms'];

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-13');
  return PATHS.flatMap((path) =>
    (['en', 'ar'] as const).map((lang) => ({
      url: `${SITE.url}${localePath(path, lang)}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.7,
      alternates: {
        languages: {
          en: `${SITE.url}${localePath(path, 'en')}`,
          ar: `${SITE.url}${localePath(path, 'ar')}`,
        },
      },
    })),
  );
}
