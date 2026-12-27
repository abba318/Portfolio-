export const SITE_URL = 'https://www.horizon5.name.ng';
export const BRAND_NAME = 'horizon5';
export const FOUNDER_NAME = 'Sulaiman Mustafa';
export const WHATSAPP_PHONE = '2348079868108';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello horizon5, I would like to discuss a website or software project.';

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
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: BRAND_NAME,
      url: SITE_URL,
      description:
        'horizon5 is a web development and software solutions business based in Minna, Nigeria, building business websites, e-commerce storefronts, restaurant websites, and custom web applications.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Minna',
        addressRegion: 'Niger State',
        addressCountry: 'NG',
      },
      areaServed: [
        { '@type': 'City', name: 'Minna' },
        { '@type': 'City', name: 'Abuja' },
        { '@type': 'City', name: 'Lagos' },
        { '@type': 'Country', name: 'Nigeria' },
      ],
      serviceType: [
        'Business website development',
        'E-commerce website development',
        'Restaurant website development',
        'Custom web application development',
      ],
      knowsAbout: [
        'Web development',
        'React',
        'Next.js',
        'TypeScript',
        'Node.js',
        'PostgreSQL',
        'E-commerce development',
        'Paystack integration',
      ],
      founder: { '@id': `${SITE_URL}/#founder` },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+2348079868108',
          contactType: 'project enquiries',
          url: whatsappHref(),
          availableLanguage: 'English',
        },
        {
          '@type': 'ContactPoint',
          email: 'help@horizon5.name.ng',
          contactType: 'customer support',
          availableLanguage: 'English',
        },
        {
          '@type': 'ContactPoint',
          email: 'ceo@horizon5.name.ng',
          contactType: 'executive enquiries',
          availableLanguage: 'English',
        },
      ],
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: FOUNDER_NAME,
      jobTitle: 'Founder and CEO',
      description:
        'Sulaiman Mustafa is the Founder and CEO of horizon5, a web developer working with React, Next.js, TypeScript, Node.js, PostgreSQL, Paystack, Gemini, and Kotlin.',
      worksFor: { '@id': `${SITE_URL}/#organization` },
      url: `${SITE_URL}/about`,
      sameAs: [
        'https://github.com/abba318',
        'https://github.com/sulaimanmustafa718-wq',
      ],
      knowsAbout: [
        'React',
        'Next.js',
        'TypeScript',
        'Node.js',
        'PostgreSQL',
        'Prisma',
        'Paystack integration',
        'Google Gemini API integration',
        'Kotlin and Jetpack Compose',
        'Full-stack web development',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
      about: { '@id': `${SITE_URL}/#founder` },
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
      'Yes. The demo includes a landing page, menu search controls, and links for cart, reservations, and order tracking. The menu API returned HTTP 503 during a check on 27 December 2026, so live menu loading and checkout could not be confirmed.',
    link: { href: '/projects/restaurant-website', label: 'Read the restaurant website case study.' },
    schemaAnswer:
      'Yes. The restaurant demo includes a landing page, menu search controls, and links for cart, reservations, and order tracking. The menu API returned HTTP 503 during a check on 27 December 2026, so live menu loading and checkout could not be confirmed.',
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
      'Send a WhatsApp message or email help@horizon5.name.ng with the kind of site or app you need, the main features, and any budget or timing constraints. Sulaiman will discuss the scope before preparing a quote.',
    link: { href: '/contact', label: 'Contact horizon5.' },
    schemaAnswer:
      'Send a WhatsApp message or email help@horizon5.name.ng with the kind of site or app you need, the main features, and any budget or timing constraints. Sulaiman will discuss the scope before preparing a quote.',
  },
  {
    question: 'Where does horizon5 provide services?',
    answer:
      'horizon5 is based in Minna, Niger State, and supports projects in Abuja, Lagos, and remotely across all 36 Nigerian states and the Federal Capital Territory.',
    link: { href: '/service-areas', label: 'View all service areas in Nigeria.' },
    schemaAnswer:
      'horizon5 is based in Minna, Niger State, and supports projects in Abuja, Lagos, and remotely across all 36 Nigerian states and the Federal Capital Territory.',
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
