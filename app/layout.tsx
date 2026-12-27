import type { Metadata, Viewport } from 'next';
import './globals.css';
import { BRAND_NAME, SITE_URL, organizationSchema, structuredData } from '@/lib/site';

export const viewport: Viewport = {
  themeColor: '#0b1116',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'horizon5 | Web Development and Software Solutions',
    template: '%s | horizon5',
  },
  description:
    'horizon5 builds affordable business websites, e-commerce storefronts, restaurant websites, and custom web applications in Nigeria. Founder and CEO: Sulaiman Mustafa.',
  keywords: [
    'horizon5',
    'Sulaiman Mustafa',
    'web developer in Nigeria',
    'web developer in Minna',
    'web development in Abuja',
    'web development in Lagos',
    'Next.js developer Nigeria',
    'React developer Nigeria',
    'e-commerce website Nigeria',
    'software development Nigeria',
  ],
  authors: [{ name: 'Sulaiman Mustafa', url: `${SITE_URL}/about` }],
  creator: 'Sulaiman Mustafa',
  publisher: BRAND_NAME,
  applicationName: BRAND_NAME,
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  alternates: { canonical: '/' },
  openGraph: {
    title: 'horizon5 | Web Development and Software Solutions',
    description:
      'Affordable business websites, e-commerce storefronts, restaurant websites, and custom web applications in Nigeria. Founded by Sulaiman Mustafa.',
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: 'en_NG',
    type: 'website',
    images: [
      {
        url: '/images/clothing-store-demo.webp',
        width: 1280,
        height: 640,
        alt: 'Clothing storefront demo displayed in a browser',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'horizon5 | Web Development and Software Solutions',
    description:
      'Business websites, e-commerce storefronts, restaurant websites, and custom web applications in Nigeria by Sulaiman Mustafa.',
    images: ['/images/clothing-store-demo.webp'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
