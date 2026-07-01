import { ContactSection } from '@/components/site/contact-section';
import { DepartmentsGrid } from '@/components/site/departments-grid';
import { DoctorsSection } from '@/components/site/doctors-section';
import { HeroSection } from '@/components/site/hero-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DoctorsSection />
      <DepartmentsGrid />
      <ContactSection />
    </>
  );
}
