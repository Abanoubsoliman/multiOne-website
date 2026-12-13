import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import ContactView from '@/views/ContactView';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  path: '/contact',
  title: 'Contact',
  description: 'Talk to The MultiOne about a villa, office or commercial project in Cairo or Dubai. Phone, email and a contact form.',
});

export default function Page() {
  return <ContactView lang="en" />;
}
