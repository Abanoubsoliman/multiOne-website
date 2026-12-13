import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import HomeView from '@/views/HomeView';

export const metadata: Metadata = pageMetadata({
  lang: 'ar',
  path: '/',
  title: 'أتمتة وشبكات، القاهرة ودبي',
  description: 'ذا ملتي وان مكانك الواحد للأتمتة والشبكات: شبكات المنازل، التحكم في الإضاءة والستائر، الري، الأمان والشبكات التجارية.',
});

export default function Page() {
  return <HomeView lang="ar" />;
}
