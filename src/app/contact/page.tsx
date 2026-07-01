import type { Metadata } from 'next';

import { ContactSection } from '@/components/site/contact-section';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Call, message, or visit ${site.name} for fast assistance.`,
};

export default function ContactPage() {
  return <ContactSection />;
}

