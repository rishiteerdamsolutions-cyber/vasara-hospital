import type { Metadata } from 'next';

import { DoctorsSection } from '@/components/site/doctors-section';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Doctors',
  description: `Meet the doctors at ${site.name}.`,
};

export default function DoctorsPage() {
  return <DoctorsSection variant="full" />;
}
