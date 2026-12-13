import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import AboutView from '@/views/AboutView';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  path: '/about',
  title: 'About',
  description: 'The MultiOne is an automation and networking integrator for residential and commercial clients, with offices in Cairo and Dubai.',
});

export default function Page() {
  return <AboutView lang="en" />;
}
