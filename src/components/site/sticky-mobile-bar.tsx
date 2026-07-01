import Link from 'next/link';

import { buttonStyles } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { createTelLink } from '@/lib/links';
import { site } from '@/lib/site';

export function StickyMobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/96 shadow-[0_-12px_50px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
      <Container className="grid grid-cols-2 gap-3 py-3">
        <Link
          href={createTelLink()}
          className={buttonStyles({ variant: 'primary', size: 'lg', className: 'w-full' })}
        >
          Call Now
        </Link>
        <Link
          href={site.mapsUrl}
          className={buttonStyles({ variant: 'secondary', size: 'lg', className: 'w-full' })}
        >
          Get Directions
        </Link>
      </Container>
    </div>
  );
}
