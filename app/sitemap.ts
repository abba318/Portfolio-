import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const publicPaths = [
  '/',
  '/about',
  '/services',
  '/service-areas',
  '/projects',
  '/projects/clothing-store',
  '/projects/restaurant-website',
  '/contact',
  '/terms-of-service',
  '/privacy-policy',
  '/refund-returns-policy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
