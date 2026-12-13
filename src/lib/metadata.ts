import type { Metadata } from 'next';
import { SITE, localePath } from './site';
import type { Lang } from './dict';

const OG_IMAGE = { url: `${SITE.url}/images/og.jpg`, width: 1200, height: 630 };

type Options = {
  lang: Lang;
  /** Path without the /ar prefix, e.g. '/about'. */
  path: string;
  title: string;
  description: string;
};

/** Canonical URL, hreflang alternates, Open Graph and Twitter tags for one page in one language. */
export function pageMetadata({ lang, path, title, description }: Options): Metadata {
  const url = `${SITE.url}${localePath(path, lang) === '/' ? '/' : localePath(path, lang)}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE.url}${localePath(path, 'en')}`,
        ar: `${SITE.url}${localePath(path, 'ar')}`,
        'x-default': `${SITE.url}${localePath(path, 'en')}`,
      },
    },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      locale: lang === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: lang === 'ar' ? 'en_US' : 'ar_EG',
      url,
      title,
      description,
      images: [{ ...OG_IMAGE, alt: SITE.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** LocalBusiness structured data, built only from facts published on the site. */
export function businessJsonLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE.url}/#business`,
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
    image: OG_IMAGE.url,
    logo: `${SITE.url}/images/logo-full.png`,
    sameAs: [SITE.instagram],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '7 AbdelMoneim Fawzi',
      addressLocality: 'New Nozha, Cairo',
      addressCountry: 'EG',
    },
    areaServed: ['EG', 'AE'],
    knowsLanguage: lang === 'ar' ? ['ar', 'en'] : ['en', 'ar'],
    description:
      lang === 'ar'
        ? 'ذا ملتي وان: أتمتة وشبكات للعملاء السكنيين والتجاريين، بمكاتب في القاهرة ودبي.'
        : 'The MultiOne: automation and networking for residential and commercial clients, with offices in Cairo and Dubai.',
  };
}
