import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import HomeView from '@/views/HomeView';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  path: '/',
  title: 'Automation & Networking, Cairo & Dubai',
  description: 'The MultiOne is the one stop shop for automation and networking: home networking, lighting and shutter control, irrigation, security and commercial networks.',
});

export default function Page() {
  return <HomeView lang="en" />;
}
