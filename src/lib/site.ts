import type { Lang } from './dict';

/**
 * Single source of truth for company facts, links and asset paths.
 * Every value here is either published on themultione.com or was supplied by the owner.
 * Do not add numbers (projects, clients, years) that are not verified: the site must not invent claims.
 */

// Set NEXT_PUBLIC_BASE_PATH when the site is served from a sub-path (e.g. GitHub Pages project sites).
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Prefix a public asset path with the deploy base path. */
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const SITE = {
  name: 'The MultiOne',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://themultione.com').replace(/\/+$/, ''),
  email: 'info@themultione.com',
  phone: '+20 121 1197 228',
  phoneHref: 'tel:+201211197228',
  dubaiPhone: '+971 52 521 1284',
  dubaiPhoneHref: 'tel:+971525211284',
  address: '7 AbdelMoneim Fawzi, New Nozha, Cairo, Egypt',
  addressAr: '7 شارع عبد المنعم فوزي، النزهة الجديدة، القاهرة، مصر',
  locality: 'New Nozha, Cairo',
  country: 'EG',
  instagram: 'https://www.instagram.com/the_multione_',
  instagramHandle: '@the_multione_',
  mapQuery: '7 AbdelMoneim Fawzi, New Nozha, Cairo, Egypt',
} as const;

export const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`;

/** Site sections, in navigation order. */
export const ROUTES = [
  { path: '/smart-home', key: 'smartHome' },
  { path: '/smart-office', key: 'smartOffice' },
  { path: '/services', key: 'services' },
  { path: '/about', key: 'about' },
  { path: '/contact', key: 'contact' },
] as const;

export const LEGAL_ROUTES = [
  { path: '/privacy-policy', key: 'privacy' },
  { path: '/terms', key: 'terms' },
] as const;

/** Path for a route in a given language. Arabic lives under /ar. */
export const localePath = (path: string, lang: Lang) => {
  const clean = path === '/' ? '' : path.replace(/\/+$/, '');
  return lang === 'ar' ? `/ar${clean}` : clean || '/';
};

/**
 * Facts shown under the hero. All three are verifiable from the company's own material:
 * two offices (Cairo, Dubai), six solution lines (see services), one app (see FAQ).
 * Labels live in the dictionary under `facts`.
 */
export const FACTS = [
  { key: 'offices', value: '2' },
  { key: 'lines', value: '6' },
  { key: 'app', value: '1' },
] as const;

/** Brands whose devices we integrate. Logos are the manufacturers' own. */
export const BRANDS = [
  { src: '/images/knx-logo.png', name: 'KNX', w: 1200, h: 573 },
  { src: '/images/fibaro.png', name: 'Fibaro', w: 412, h: 122 },
  { src: '/images/Hikvision_logo.jpeg', name: 'Hikvision', w: 446, h: 113 },
  { src: '/images/dhua.png', name: 'Dahua', w: 290, h: 174 },
  { src: '/images/philips.png', name: 'Philips', w: 259, h: 194 },
] as const;

/** Date shown on the legal pages. Update by hand when the text changes. */
export const LEGAL_UPDATED = '2026-12-13';
