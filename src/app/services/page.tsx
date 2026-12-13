import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import ServicesView from '@/views/ServicesView';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  path: '/services',
  title: 'Services',
  description: 'Home networking, lighting control, shutter control, garden irrigation, security systems and commercial-grade networking, supplied and supported by one team.',
});

export default function Page() {
  return <ServicesView lang="en" />;
}
