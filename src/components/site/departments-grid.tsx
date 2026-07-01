import Link from 'next/link';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { departmentCards } from '@/lib/site';

export function DepartmentsGrid() {
  return (
    <section className="scroll-mt-24 py-16 md:py-20">
      <Container className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
              Core Departments
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Care pathways designed for quick access and scalable growth.
            </h2>
          </div>
          <Link href="/services" className="hidden text-sm font-medium text-primary md:inline-flex">
            View services
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {departmentCards.map((department) => (
            <Link key={department.slug} href={`/departments/${department.slug}`} className="group">
              <Card className="h-full transition duration-200 group-hover:-translate-y-1 group-hover:shadow-glow">
                <CardHeader className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    {department.eyebrow}
                  </p>
                  <CardTitle className="text-2xl">{department.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-[15px] leading-7">
                    {department.summary}
                  </CardDescription>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    {department.routeLabel}
                    <span aria-hidden="true">→</span>
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
