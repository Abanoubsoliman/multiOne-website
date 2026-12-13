import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import LegalView from '@/views/LegalView';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  path: '/terms',
  title: 'Terms of Use',
  description: 'The terms that cover use of this website, quotations and content.',
});

export default function Page() {
  return <LegalView lang="en" kind="terms" />;
}
