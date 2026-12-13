import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import ContactView from '@/views/ContactView';

export const metadata: Metadata = pageMetadata({
  lang: 'ar',
  path: '/contact',
  title: 'تواصل معنا',
  description: 'كلم ذا ملتي وان عن فيلا أو مكتب أو مشروع تجاري في القاهرة أو دبي. تليفون وإيميل وفورم تواصل.',
});

export default function Page() {
  return <ContactView lang="ar" />;
}
