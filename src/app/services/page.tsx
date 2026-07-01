import type { Metadata } from 'next';

import { ServicesAccordion } from '@/components/site/services-accordion';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Services & Treatments',
  description: `Detailed service catalogue for ${site.name}, including maternity, surgery, ENT, outpatient, ICU, and inpatient care.`,
};

export default function ServicesPage() {
  return <ServicesAccordion />;
}

