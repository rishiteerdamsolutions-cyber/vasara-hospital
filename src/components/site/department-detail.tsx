import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { buttonStyles } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { createTelLink, createWhatsAppLink } from '@/lib/links';
import { site, type DepartmentCard, type ServiceSection } from '@/lib/site';

type DepartmentDetailProps = {
  department: DepartmentCard;
  services: ServiceSection;
};

export function DepartmentDetail({ department, services }: DepartmentDetailProps) {
  return (
    <main>
      <section className="py-14 md:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <div className="space-y-6">
            <Badge className="border-accent/20 bg-accent/10 text-accent">{department.eyebrow}</Badge>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                {department.title}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                {department.summary}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href={createTelLink()}
                className={buttonStyles({ size: 'lg', className: 'w-full sm:w-auto' })}
              >
                Call Now
              </Link>
              <Link
                href={site.mapsUrl}
                className={buttonStyles({
                  variant: 'secondary',
                  size: 'lg',
                  className: 'w-full sm:w-auto',
                })}
              >
                Get Directions
              </Link>
              <a
                href={createWhatsAppLink({
                  department: department.title,
                })}
                className={buttonStyles({
                  variant: 'outline',
                  size: 'lg',
                  className: 'w-full sm:w-auto',
                })}
              >
                WhatsApp inquiry
              </a>
            </div>
          </div>

          <Card className="shadow-glow">
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Service snapshot
              </p>
              <CardTitle>{services.title}</CardTitle>
              <CardDescription>{services.description}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {services.items.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm leading-6 text-foreground"
                >
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>
        </Container>
      </section>

      <section className="pb-16 md:pb-20">
        <Container className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            {
              title: 'Need help choosing a doctor?',
              description:
                'Call our front desk and we’ll guide you to the right specialist or department.',
            },
            {
              title: 'Plan your visit',
              description:
                'Use Get Directions to reach the hospital quickly and confirm the location before you travel.',
            },
            {
              title: 'Share your concern',
              description:
                'Send a WhatsApp inquiry with the patient name and symptoms so the team can prepare.',
            },
          ].map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{item.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </Container>
      </section>
    </main>
  );
}
