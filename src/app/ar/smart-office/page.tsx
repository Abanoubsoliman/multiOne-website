import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import SolutionView from '@/views/SolutionView';

export const metadata: Metadata = pageMetadata({
  lang: 'ar',
  path: '/smart-office',
  title: 'المكتب الذكي',
  description: 'أتمتة غرف الاجتماعات، تحكم بالتواجد والإضاءة الطبيعية، تحكم في الدخول ومراقبة المبنى للمكاتب والأماكن التجارية.',
});

export default function Page() {
  return <SolutionView lang="ar" variant="office" />;
}
