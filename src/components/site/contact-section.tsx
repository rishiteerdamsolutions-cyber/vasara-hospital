import Link from 'next/link';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { QuickContactForm } from './quick-contact-form';
import { MapCard } from './map-card';
import { site } from '@/lib/site';
import { buttonStyles } from '@/components/ui/button';

export function ContactSection() {
  return (
    <section className="py-16 md:py-20">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow="Quick Contact"
          title="Reach our team quickly by call, WhatsApp, or directions."
          description="Share your details below and our front desk can help guide you to the right department."
        />

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card>
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Inquiry form
              </p>
              <CardTitle>Tell us what you need</CardTitle>
            </CardHeader>
            <CardContent>
              <QuickContactForm />
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <MapCard />
            <Card>
              <CardHeader>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                  Direct access
                </p>
                <CardTitle>Primary contact actions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3">
                <Link
                  href={site.phoneTel}
                  className={buttonStyles({ variant: 'primary', size: 'lg', className: 'w-full' })}
                >
                  Call {site.phoneDisplay}
                </Link>
                <Link
                  href={site.mapsUrl}
                  className={buttonStyles({
                    variant: 'secondary',
                    size: 'lg',
                    className: 'w-full',
                  })}
                >
                  Open directions
                </Link>
                <a
                  href={`https://wa.me/${site.whatsappDigits}`}
                  className={buttonStyles({
                    variant: 'outline',
                    size: 'lg',
                    className: 'w-full',
                  })}
                >
                  WhatsApp front desk
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
