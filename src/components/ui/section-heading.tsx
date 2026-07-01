import { Badge } from './badge';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? <Badge className="mb-4 border-accent/20 bg-accent/10 text-accent">{eyebrow}</Badge> : null}
      <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-[15px]">{description}</p>
      ) : null}
    </div>
  );
}

