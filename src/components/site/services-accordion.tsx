import Link from 'next/link';

import { Disclosure } from '@/components/ui/disclosure';
import { Container } from '@/components/ui/container';
import { serviceSections } from '@/lib/site';

export function ServicesAccordion() {
  return (
    <section className="py-16 md:py-20">
      <Container className="space-y-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
            Services & Treatments
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Structured care categories that read well on mobile and scale cleanly later.
          </h1>
          <p className="text-sm leading-7 text-muted-foreground md:text-[15px]">
            Every specialty below is presented as a reusable content block, making it simple to
            connect appointment booking, EHR lookups, or CMS-managed updates down the road.
          </p>
        </div>

        <div className="grid gap-4">
          {serviceSections.map((section, index) => (
            <Disclosure
              key={section.slug}
              title={section.title}
              eyebrow={section.routeLabel}
              defaultOpen={index === 0}
            >
              <div className="space-y-5">
                <p className="max-w-3xl text-sm leading-7 text-muted-foreground md:text-[15px]">
                  {section.description}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm leading-6 text-foreground"
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/departments/${section.slug}`}
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl border border-border bg-white px-4 text-sm font-medium text-foreground transition hover:border-primary/25 hover:bg-surface sm:w-auto"
                  >
                    Open category page
                  </Link>
                  <Link
                    href="/contact#inquiry"
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 sm:w-auto"
                  >
                    Book Appointment Now
                  </Link>
                </div>
              </div>
            </Disclosure>
          ))}
        </div>
      </Container>
    </section>
  );
}
