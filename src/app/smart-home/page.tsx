import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import SolutionView from '@/views/SolutionView';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  path: '/smart-home',
  title: 'Smart Home',
  description: 'Lighting scenes, climate, shutters, audio, security and intercom for villas and apartments, controlled from wall panels, the app or voice.',
});

export default function Page() {
  return <SolutionView lang="en" variant="home" />;
}
