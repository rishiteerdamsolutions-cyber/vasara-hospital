import Image from 'next/image';
import Link from 'next/link';

import { Container } from '@/components/ui/container';
import { navigationLinks, site } from '@/lib/site';
import { createTelLink } from '@/lib/links';

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-white/80">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.15fr_0.85fr_0.85fr]">
        <div className="space-y-4">
          <p className="text-lg font-semibold text-foreground">{site.name}</p>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">{site.description}</p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">Quick Links</p>
          <div className="grid gap-2">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">Contact</p>
          <div className="grid gap-2 text-sm leading-6 text-muted-foreground">
            <p>{site.address}</p>
            <Link href={createTelLink()} className="transition hover:text-foreground">
              {site.phoneDisplay}
            </Link>
            <p>{site.hours}</p>
          </div>
        </div>
      </Container>

      <div className="border-t border-border/70">
        <Container className="flex flex-col gap-3 py-5 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a
            href="https://www.aideveloperindia.store"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-medium transition hover:text-foreground"
            aria-label="Built by AI Developer India"
          >
            <span>Built by</span>
            <Image
              src="/A-logo.png"
              alt="AI Developer India"
              width={48}
              height={48}
              className="h-8 w-8 shrink-0 object-contain"
            />
            <span>AI Developer India</span>
          </a>
        </Container>
      </div>
    </footer>
  );
}
