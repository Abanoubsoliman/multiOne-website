import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import ServicesView from '@/views/ServicesView';

export const metadata: Metadata = pageMetadata({
  lang: 'ar',
  path: '/services',
  title: 'خدماتنا',
  description: 'شبكات المنازل، التحكم في الإضاءة والستائر، ري الحدائق، أنظمة الأمان والشبكات التجارية، بتوريد ودعم من فريق واحد.',
});

export default function Page() {
  return <ServicesView lang="ar" />;
}
