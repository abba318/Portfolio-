export const SITE_URL = 'https://horizon5.name.ng';
export const BRAND_NAME = '5horizon';
export const FOUNDER_NAME = 'Sulaiman Mustafa';
export const WHATSAPP_PHONE = '2348079868108';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello 5horizon, I would like to discuss a website or software project.';

export function whatsappHref(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function structuredData(value: Record<string, unknown>): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: BRAND_NAME,
      url: SITE_URL,
      description:
        '5horizon is a Nigeria-based web development and software solutions business building business websites, e-commerce storefronts, restaurant websites, and custom web applications.',
      areaServed: {
        '@type': 'Country',
        name: 'Nigeria',
      },
      founder: { '@id': `${SITE_URL}/#founder` },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+2348079868108',
        contactType: 'project enquiries',
        url: whatsappHref(),
        availableLanguage: 'English',
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: FOUNDER_NAME,
      jobTitle: 'Founder & CEO, React and Next.js Developer',
      description:
        'Sulaiman Mustafa is the Founder & CEO of 5horizon and a React and Next.js developer working with TypeScript.',
      worksFor: { '@id': `${SITE_URL}/#organization` },
      url: `${SITE_URL}/about`,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
  ],
} satisfies Record<string, unknown>;

export const faqs = [
  {
    question: 'Can you build an online clothing store?',
    answer:
      'Yes. The demo shows a product catalogue, category filters, sorting, quick-view controls, and a cart count. Payment and fulfilment were not verified in that demo.',
    link: { href: '/projects/clothing-store', label: 'Read the clothing storefront case study.' },
    schemaAnswer:
      'Yes. The clothing storefront demo shows a product catalogue, category filters, sorting, quick-view controls, and a cart count. Payment and fulfilment were not verified in that demo.',
  },
  {
    question: 'Can you build a restaurant website?',
    answer:
      'Yes. The demo includes a landing page, menu search controls, and links for cart, reservations, and order tracking. Its menu API returned an error during our review, so menu loading and checkout could not be confirmed.',
    link: { href: '/projects/restaurant-website', label: 'Read the restaurant website case study.' },
    schemaAnswer:
      'Yes. The restaurant demo includes a landing page, menu search controls, and links for cart, reservations, and order tracking. Its menu API returned an error during review, so menu loading and checkout could not be confirmed.',
  },
  {
    question: 'Can I test a live demo before contacting you?',
    answer:
      'Yes. Both public demos are available from the projects page. They are demonstrations, not claims about client results.',
    link: { href: '/projects', label: 'Browse the live project demos.' },
    schemaAnswer:
      'Yes. Both public demos are linked from the projects page. They are demonstrations, not claims about client results.',
  },
  {
    question: 'How do I request a quote?',
    answer:
      'Send a WhatsApp message with the kind of site or app you need, the main features, and any budget or timing constraints. Sulaiman will discuss the scope before preparing a quote.',
    link: { href: '/contact', label: 'Contact 5horizon.' },
    schemaAnswer:
      'Send a WhatsApp message with the kind of site or app you need, the main features, and any budget or timing constraints. Sulaiman will discuss the scope before preparing a quote.',
  },
  {
    question: 'Can you work with a smaller budget?',
    answer:
      'Yes. Share the budget range and your top priorities. The first phase can focus on essential pages and features, with optional work planned for later. The scope and quote are agreed before work begins.',
    link: { href: '/services#scope-and-quote', label: 'See how project scope and quotes are handled.' },
    schemaAnswer:
      'Yes. Share the budget range and your top priorities. The first phase can focus on essential pages and features, with optional work planned for later. The scope and quote are agreed before work begins.',
  },
  {
    question: 'What information should I provide for a project?',
    answer:
      'Share the business goal, intended users, pages or features, any existing website or domain, and the content or images you already have. A budget range and preferred timing help shape a useful estimate.',
    schemaAnswer:
      'Share the business goal, intended users, pages or features, any existing website or domain, and the content or images you already have. A budget range and preferred timing help shape a useful estimate.',
  },
];
