import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import LegalView from '@/views/LegalView';

export const metadata: Metadata = pageMetadata({
  lang: 'ar',
  path: '/terms',
  title: 'شروط الاستخدام',
  description: 'الشروط اللي بتنظم استخدام الموقع وعروض الأسعار والمحتوى.',
});

export default function Page() {
  return <LegalView lang="ar" kind="terms" />;
}
