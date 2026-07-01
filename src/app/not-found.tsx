import Link from 'next/link';

import { buttonStyles } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <Container className="max-w-3xl space-y-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">404</p>
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            We could not find that page.
          </h1>
          <p className="text-base leading-8 text-muted-foreground">
            The route may have moved or the department page you are looking for does not exist
            yet.
          </p>
        </div>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonStyles({ size: 'lg', className: 'w-full sm:w-auto' })}>
            Back to home
          </Link>
          <Link
            href="/services"
            className={buttonStyles({
              variant: 'secondary',
              size: 'lg',
              className: 'w-full sm:w-auto',
            })}
          >
            View services
          </Link>
        </div>
      </Container>
    </section>
  );
}
