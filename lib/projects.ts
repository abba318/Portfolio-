export type DemoProject = {
  slug: string;
  title: string;
  shortTitle: string;
  demoName: string;
  summary: string;
  overview: string;
  problem: string;
  image: string;
  imageAlt: string;
  demoUrl: string;
  features: string[];
  decisions: string[];
  status: string;
  enquiryMessage: string;
  stack: { label: string; detail: string }[];
  testAccess?: { path: string; email: string; password: string; note: string };
};

export const demoProjects: DemoProject[] = [
  {
    slug: 'clothing-store',
    title: 'Clothing e-commerce storefront',
    shortTitle: 'Clothing storefront',
    demoName: 'LUMIÈRE textile storefront demo',
    summary:
      'A textile storefront demo with a browsable catalogue, category filters, sorting, product quick view, and cart controls.',
    overview:
      'The demo presents a fabric catalogue for shoppers who want to compare textile types and listed prices before adding an item to a cart.',
    problem:
      'A clothing or fabric business needs a clear way to organise products and help shoppers move from browsing to a cart without relying on a single contact link.',
    image: '/images/clothing-store-demo.webp',
    imageAlt: 'Screenshot of the LUMIÈRE clothing and textile storefront demo',
    demoUrl: 'https://cloth-demo-gray.vercel.app/',
    features: [
      'Homepage hero and collection links for Aso Oke, lace, Adire, and Ankara textiles.',
      'A catalogue displaying eight items with Naira prices, category filters, and sort choices.',
      'Product quick-view and Add to Cart controls; the cart count changed during review.',
      'A newsletter sign-up form is visible; submitting it was not tested.',
    ],
    decisions: [
      'Product categories and sort choices sit directly above the catalogue so shoppers can narrow the visible items.',
      'The cart count gives immediate feedback when an item is added.',
      'The preview uses a homepage screenshot and opens the live demo in a separate tab instead of embedding the full store.',
    ],
    stack: [
      { label: 'Interface', detail: 'Next.js App Router, React, TypeScript, Tailwind CSS 4, and Lucide React.' },
      { label: 'Product and browser state', detail: 'The sample catalog, admin session, cart, and wishlist use browser localStorage. Each visitor has a separate local copy; there is no shared catalog database.' },
      { label: 'AI assistant', detail: 'A Next.js API route uses Google Gemini through the @google/genai SDK when GEMINI_API_KEY is configured. Live AI access was not checked.' },
      { label: 'Checkout', detail: 'The demo calculates shipping, VAT, discounts, and an order confirmation in the browser. It does not charge a payment method or save an order to a server.' },
      { label: 'Hosting', detail: 'Deployed on Vercel.' },
    ],
    status:
      'Public interactive demo. It is presented as a storefront demonstration, not as a verified client result. Payment processing, fulfilment, and order operations were not verified.',
    enquiryMessage:
      'Hello horizon5, I would like to discuss an e-commerce storefront similar to the clothing demo.',
  },
  {
    slug: 'restaurant-website',
    title: 'Restaurant website',
    shortTitle: 'Restaurant website',
    demoName: 'NaijaGrill restaurant website demo',
    summary:
      'A restaurant website demo with a food-led homepage, menu search controls, and paths to the cart, reservations, and order tracking.',
    overview:
      'The demo gives a restaurant a prominent homepage and separates menu browsing, reservations, cart access, and order tracking into clear paths.',
    problem:
      'Restaurant visitors need to find the menu and reach the next step—ordering, reserving, or checking an order—from a phone or desktop browser.',
    image: '/images/restaurant-website-demo.webp',
    imageAlt: 'Screenshot of the NaijaGrill restaurant website demo homepage',
    demoUrl: 'https://restaurant-website-three-orpin.vercel.app/',
    features: [
      'A responsive restaurant landing page with prominent menu and order links.',
      'A menu section with a dish search field and category control.',
      'Navigation paths for cart/checkout, reservations, and order tracking.',
      'A light and dark theme control is present in the interface.',
    ],
    decisions: [
      'Menu browsing, reservations, cart access, and order tracking are exposed as separate visitor paths.',
      'The main page leads with menu and order actions before the supporting restaurant information.',
      'The portfolio uses a light screenshot preview and links to the live demo instead of loading a heavy iframe.',
    ],
    stack: [
      { label: 'Application', detail: 'Next.js App Router, React, TypeScript, and Tailwind CSS 4.' },
      { label: 'Database', detail: 'PostgreSQL through node-postgres (pg), configured with DATABASE_URL and connected to Neon in the hosted setup.' },
      { label: 'Payments', detail: 'Paystack transaction initialization, verification, and webhook handling are implemented server-side.' },
      { label: 'Email and operations', detail: 'Nodemailer sends Gmail-based notifications; a Telegram bot supports order operations; QR codes are generated with qrcode.' },
      { label: 'Hosting', detail: 'Deployed on Vercel. The live menu API returned three categories and menu items on 30 December 2026.' },
    ],
    testAccess: {
      path: '/admin',
      email: 'test@horizon5.name.ng',
      password: 'TEST123(abc)',
      note: 'Open Staff Access on the restaurant demo and enter these credentials. This is email-and-password staff sign-in, not Google OAuth.',
    },
    status:
      'Public demo. The homepage and /api/menu returned HTTP 200 on 30 December 2026. Checkout, payment completion, reservations, order tracking, and staff sign-in were not independently tested during this update.',
    enquiryMessage:
      'Hello horizon5, I would like to discuss a restaurant website similar to the restaurant demo.',
  },
];

export function getDemoProject(slug: string): DemoProject | undefined {
  return demoProjects.find((project) => project.slug === slug);
}
