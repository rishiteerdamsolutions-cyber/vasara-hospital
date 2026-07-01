import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { site } from '@/lib/site';
import { createMapEmbedUrl } from '@/lib/links';

export function MapCard() {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Location</p>
        <CardTitle>Find us in Karimnagar</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="overflow-hidden rounded-3xl border border-border bg-surface">
          <iframe
            title="Vasara Hospital map"
            src={createMapEmbedUrl()}
            className="h-[260px] w-full md:h-[320px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="space-y-2 text-sm leading-7 text-muted-foreground">
          <p>{site.address}</p>
          <p>{site.hours}</p>
        </div>
      </CardContent>
    </Card>
  );
}

