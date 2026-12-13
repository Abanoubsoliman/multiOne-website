import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import SolutionView from '@/views/SolutionView';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  path: '/smart-office',
  title: 'Smart Office',
  description: 'Meeting room automation, occupancy and daylight control, access control and building monitoring for offices and commercial spaces.',
});

export default function Page() {
  return <SolutionView lang="en" variant="office" />;
}
