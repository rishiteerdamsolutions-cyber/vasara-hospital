import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { buttonStyles } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { createTelLink } from '@/lib/links';
import { site } from '@/lib/site';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(15,64,143,0.09),transparent_34%),radial-gradient(circle_at_top_right,rgba(27,179,153,0.11),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.98),rgba(245,250,252,0.92))]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-medical-grid bg-[length:24px_24px] opacity-30" />

      <Container className="grid gap-10 py-14 md:py-20 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
        <div className="space-y-7">
          <div className="flex flex-wrap gap-2">
            <Badge className="border-primary/20 bg-primary/10 text-primary">24/7 Emergency</Badge>
            <Badge className="border-accent/20 bg-accent/10 text-accent">Multi-specialty care</Badge>
            <Badge className="border-border bg-white/90 text-muted-foreground">Karimnagar</Badge>
          </div>

          <div className="space-y-5">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Calm, modern hospital care for families, emergencies, and specialty treatment.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {site.name} combines women’s health, surgical care, ENT procedures, outpatient
              clinics, ICU support, and inpatient rooms in a responsive patient-first experience.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={createTelLink()} className={buttonStyles({ size: 'lg', className: 'w-full sm:w-auto' })}>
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
            <Link
              href="/contact#inquiry"
              className={buttonStyles({
                variant: 'outline',
                size: 'lg',
                className: 'w-full sm:w-auto',
              })}
            >
              Book Appointment
            </Link>
          </div>
        </div>

          <Card className="relative overflow-hidden border-white/60 bg-white/95 shadow-glow">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(27,179,153,0.1),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(15,64,143,0.09),transparent_36%)]" />
          <CardContent className="relative space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
                Fast access
              </p>
              <p className="text-2xl font-semibold tracking-tight text-foreground">
                Emergency-ready care that stays clear and easy to access on any device.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ['Open', site.hours],
                ['Phone', site.phoneDisplay],
                ['Address', 'Karimnagar, Telangana'],
                ['Care', 'Emergency to inpatient'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-border bg-white/85 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {label}
                  </p>
                  <p className="mt-2 text-sm font-medium text-foreground">{value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-border bg-surface p-4">
              <p className="text-sm font-semibold text-foreground">Why patients choose Vasara</p>
              <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
                <li>• Direct call-to-action for urgent situations.</li>
                <li>• Clear department routing for faster patient navigation.</li>
                <li>• Spacious layouts with large touch targets for mobile use.</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}
