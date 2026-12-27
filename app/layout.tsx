import type { Metadata, Viewport } from 'next';
import './globals.css';
import { COMPANY_NAME, SITE_URL, organizationSchema, structuredData } from '@/lib/site';

export const viewport: Viewport = {
  themeColor: '#0b1116',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Web3Horizon MS | Web Development and Software Solutions',
    template: '%s | Web3Horizon MS',
  },
  description:
    'Web3Horizon MS builds business websites, e-commerce storefronts, restaurant websites, and custom web applications in Nigeria. Founder & CEO: Sulaiman Mustafa.',
  applicationName: COMPANY_NAME,
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Web3Horizon MS | Web Development and Software Solutions',
    description:
      'Business websites, e-commerce storefronts, restaurant websites, and custom web applications in Nigeria.',
    url: SITE_URL,
    siteName: COMPANY_NAME,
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
    title: 'Web3Horizon MS | Web Development and Software Solutions',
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
