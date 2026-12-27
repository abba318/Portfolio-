import type { Metadata } from 'next';
import ProjectDetail from '@/components/ProjectDetail';
import { getDemoProject } from '@/lib/projects';

const project = getDemoProject('restaurant-website')!;

export const metadata: Metadata = {
  title: 'Restaurant Website Demo',
  description:
    'Case study of a restaurant website demo with a landing page, menu search controls, and visible cart, reservation, and order-tracking paths.',
  alternates: { canonical: '/projects/restaurant-website' },
  openGraph: {
    title: 'Restaurant Website Demo | Web3Horizon MS',
    description:
      'Review the restaurant demo interface and its current menu API status before exploring the live preview.',
    url: '/projects/restaurant-website',
    type: 'website',
    images: [{ url: project.image, width: 1280, height: 640, alt: project.imageAlt }],
  },
};

export default function RestaurantWebsiteProjectPage() {
  return <ProjectDetail project={project} />;
}
