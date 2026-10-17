import type { Metadata } from 'next';
import WorksClient from '@/components/work/WorksClient';

export const metadata: Metadata = {
  title: 'Works',
  description: 'Selected engineering projects by Justin Chinonso.',
};

export default function WorksPage() {
  return <WorksClient />;
}
