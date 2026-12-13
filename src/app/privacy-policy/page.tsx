import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import LegalView from '@/views/LegalView';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  path: '/privacy-policy',
  title: 'Privacy Policy',
  description: 'What this website collects, why, who processes it and how to have it deleted.',
});

export default function Page() {
  return <LegalView lang="en" kind="privacy" />;
}
