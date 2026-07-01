import type { Metadata } from 'next';

import { DepartmentsGrid } from '@/components/site/departments-grid';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Departments',
  description: `Browse the core department pathways at ${site.name}.`,
};

export default function DepartmentsPage() {
  return <DepartmentsGrid />;
}

