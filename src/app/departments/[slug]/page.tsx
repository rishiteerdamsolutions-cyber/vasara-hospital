import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DepartmentDetail } from '@/components/site/department-detail';
import { departmentCards, getDepartmentCard, getServiceSection, site } from '@/lib/site';

type DepartmentPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return departmentCards.map((department) => ({
    slug: department.slug,
  }));
}

export async function generateMetadata({
  params,
}: DepartmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const department = getDepartmentCard(slug);

  if (!department) {
    return {
      title: 'Department not found',
    };
  }

  return {
    title: department.title,
    description: `${department.title} at ${site.name}. ${department.summary}`,
  };
}

export default async function DepartmentPage({ params }: DepartmentPageProps) {
  const { slug } = await params;
  const department = getDepartmentCard(slug);
  const services = getServiceSection(slug);

  if (!department || !services) {
    notFound();
  }

  return <DepartmentDetail department={department} services={services} />;
}

