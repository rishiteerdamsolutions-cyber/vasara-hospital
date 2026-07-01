import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { buttonStyles } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { doctors } from '@/lib/doctors';

type DoctorsSectionProps = {
  variant?: 'preview' | 'full';
};

export function DoctorsSection({ variant = 'preview' }: DoctorsSectionProps) {
  return (
    <section className="py-16 md:py-20">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow="Our Doctors"
          title={
            variant === 'full'
              ? 'A multidisciplinary team prepared for everyday care and specialty treatment.'
              : 'Meet the specialists behind Vasara Hospital.'
          }
          description={
            variant === 'full'
              ? 'These physicians anchor the hospital’s ENT, gynecology, surgery, orthopaedic, and general medicine services.'
              : 'A quick look at the core clinical team serving patients across the hospital.'
          }
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {doctors.map((doctor) => (
            <Card key={doctor.slug} className="h-full transition duration-200 hover:-translate-y-1 hover:shadow-glow">
              <CardHeader className="space-y-3">
                <Badge className="w-fit border-accent/20 bg-accent/10 text-accent">{doctor.department}</Badge>
                <CardTitle className="text-2xl">{doctor.name}</CardTitle>
                <CardDescription className="text-sm font-medium text-primary">
                  {doctor.qualifications}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Specialty
                  </p>
                  <p className="text-sm leading-7 text-foreground" lang="te">
                    {doctor.specialtyTe}
                  </p>
                  <p className="text-sm leading-7 text-muted-foreground">{doctor.specialtyEn}</p>
                </div>

                {variant === 'full' ? (
                  <div className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm leading-6 text-muted-foreground">
                    Consultation available for hospital patients across the relevant specialty
                    pathway.
                  </div>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>

        {variant === 'preview' ? (
          <div className="flex justify-start">
            <Link href="/doctors" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
              View full doctor roster
            </Link>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
