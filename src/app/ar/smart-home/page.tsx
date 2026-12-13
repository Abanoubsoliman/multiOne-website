import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import SolutionView from '@/views/SolutionView';

export const metadata: Metadata = pageMetadata({
  lang: 'ar',
  path: '/smart-home',
  title: 'البيت الذكي',
  description: 'سيناريوهات إضاءة وتكييف وستائر وصوت وأمان وإنتركم للفلل والشقق، من لوحات الحائط أو التطبيق أو الصوت.',
});

export default function Page() {
  return <SolutionView lang="ar" variant="home" />;
}
