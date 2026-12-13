import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import AboutView from '@/views/AboutView';

export const metadata: Metadata = pageMetadata({
  lang: 'ar',
  path: '/about',
  title: 'من نحن',
  description: 'ذا ملتي وان شركة أتمتة وشبكات للعملاء السكنيين والتجاريين، بمكاتب في القاهرة ودبي.',
});

export default function Page() {
  return <AboutView lang="ar" />;
}
