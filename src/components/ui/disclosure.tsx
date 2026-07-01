import type { PropsWithChildren } from 'react';

import { cn } from '@/lib/cn';

type DisclosureProps = PropsWithChildren<{
  title: string;
  eyebrow?: string;
  defaultOpen?: boolean;
}>;

export function Disclosure({ title, eyebrow, children, defaultOpen }: DisclosureProps) {
  return (
    <details
      open={defaultOpen}
      className="group overflow-hidden rounded-3xl border border-border bg-white shadow-soft"
    >
      <summary
        className={cn(
          'flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden',
        )}
      >
        <div className="space-y-1">
          {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p> : null}
          <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">{title}</h3>
        </div>
        <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-lg text-primary transition group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="border-t border-border/70 px-5 pb-5 pt-0 md:px-6 md:pb-6">
        {children}
      </div>
    </details>
  );
}
