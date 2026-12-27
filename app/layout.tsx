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
    default: '5horizon | Web Development and Software Solutions',
    template: '%s | 5horizon',
  },
  description:
    '5horizon builds business websites, e-commerce storefronts, restaurant websites, and custom web applications in Nigeria. Founder & CEO and React developer: Sulaiman Mustafa.',
  applicationName: BRAND_NAME,
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  alternates: { canonical: '/' },
  openGraph: {
    title: '5horizon | Web Development and Software Solutions',
    description:
      'Business websites, e-commerce storefronts, restaurant websites, and custom web applications in Nigeria. Founded by React and Next.js developer Sulaiman Mustafa.',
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
    title: '5horizon | Web Development and Software Solutions',
    description:
      'Business websites, e-commerce storefronts, restaurant websites, and custom web applications in Nigeria.',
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
