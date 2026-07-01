import Link from 'next/link';

import { BrandLogo } from './brand-logo';
import { buttonStyles } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { navigationLinks, site } from '@/lib/site';
import { cn } from '@/lib/cn';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-white/90 backdrop-blur-xl">
      <Container className="flex min-h-20 items-center justify-between gap-3 py-3">
        <BrandLogo />

        <nav className="hidden items-center gap-6 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link href={site.phoneTel} className={buttonStyles({ variant: 'outline' })}>
            Call Now
          </Link>
          <Link href="/contact" className={buttonStyles({ variant: 'secondary' })}>
            Book Appointment
          </Link>
        </div>

        <details className="relative md:hidden">
          <summary
            className={cn(
              'flex min-h-12 cursor-pointer list-none items-center gap-2 rounded-2xl border border-border bg-white px-4 text-sm font-medium shadow-sm [&::-webkit-details-marker]:hidden',
            )}
          >
            Menu
          </summary>
          <div className="absolute right-0 top-full z-50 mt-3 w-[min(92vw,20rem)] rounded-3xl border border-border bg-white p-3 shadow-soft">
            <div className="grid gap-1">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-foreground transition hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 grid gap-2">
              <Link
                href={site.phoneTel}
                className={buttonStyles({
                  variant: 'outline',
                  size: 'lg',
                  className: 'w-full',
                })}
              >
                Call Now
              </Link>
              <Link
                href="/contact"
                className={buttonStyles({
                  variant: 'secondary',
                  size: 'lg',
                  className: 'w-full',
                })}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </details>
      </Container>
    </header>
  );
}
