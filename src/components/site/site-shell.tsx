import type { ReactNode } from 'react';

import { Footer } from './footer';
import { Header } from './header';
import { StickyMobileBar } from './sticky-mobile-bar';

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Header />
      <main className="pb-24 md:pb-0">{children}</main>
      <Footer />
      <StickyMobileBar />
    </div>
  );
}
