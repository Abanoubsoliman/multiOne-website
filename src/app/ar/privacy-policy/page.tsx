import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import LegalView from '@/views/LegalView';

export const metadata: Metadata = pageMetadata({
  lang: 'ar',
  path: '/privacy-policy',
  title: 'سياسة الخصوصية',
  description: 'الموقع بيجمع إيه وليه ومين بيعالجه وإزاي تطلب مسحه.',
});

export default function Page() {
  return <LegalView lang="ar" kind="privacy" />;
}
