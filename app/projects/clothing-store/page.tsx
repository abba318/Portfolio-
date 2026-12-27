import type { Metadata } from 'next';
import ProjectDetail from '@/components/ProjectDetail';
import { getDemoProject } from '@/lib/projects';

const project = getDemoProject('clothing-store')!;

export const metadata: Metadata = {
  title: 'Clothing E-commerce Storefront Demo',
  description:
    'Case study of a clothing storefront demo with a textile catalogue, category filters, sorting, quick-view controls, and a cart count.',
  alternates: { canonical: '/projects/clothing-store' },
  openGraph: {
    title: 'Clothing E-commerce Storefront Demo | Web3Horizon MS',
    description:
      'Explore the visible catalogue, filters, sort controls, quick view, and cart behaviour in the clothing storefront demo.',
    url: '/projects/clothing-store',
    type: 'website',
    images: [{ url: project.image, width: 1280, height: 640, alt: project.imageAlt }],
  },
};

export default function ClothingStoreProjectPage() {
  return <ProjectDetail project={project} />;
}
