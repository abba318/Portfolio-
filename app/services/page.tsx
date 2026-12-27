import type { Metadata } from 'next';
import Link from 'next/link';
import PageFrame from '@/components/PageFrame';
import WhatsAppLink from '@/components/WhatsAppLink';

export const metadata: Metadata = {
  title: 'Affordable Web Development and Software Services',
  description:
    'Explore affordable business websites, e-commerce storefronts, restaurant websites, and custom web applications by 5horizon in Nigeria.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Affordable Web Development and Software Services | 5horizon',
    description:
      'Affordable business websites, e-commerce storefronts, restaurant websites, and custom web applications scoped to your goals and budget.',
    url: '/services',
    type: 'website',
  },
};

const services = [
  {
    id: 'business-websites',
    title: 'Business website development',
    summary:
      'A responsive website for explaining what a business does, presenting its services, and helping visitors make contact.',
    deliverables: [
      'Page structure and navigation shaped around the information visitors need.',
      'Responsive layouts for phone, tablet, and desktop screens.',
      'Contact paths, page metadata, and internal links agreed during scoping.',
    ],
  },
  {
    id: 'e-commerce',
    title: 'E-commerce website development',
    summary:
      'A storefront plan for organising products and helping shoppers browse, select, and move toward checkout.',
    deliverables: [
      'Product catalogue and category structure.',
      'Search, filters, product details, and cart behaviour where required.',
      'Checkout and payment integrations selected and verified as part of the project scope.',
    ],
    link: { href: '/projects/clothing-store', label: 'See the clothing storefront demo.' },
  },
  {
    id: 'restaurant-websites',
    title: 'Restaurant website development',
    summary:
      'A restaurant site that presents the menu and gives visitors clear next steps for ordering, reservations, or contact.',
    deliverables: [
      'Menu presentation and browsing controls based on supplied menu data.',
      'Reservation, contact, or ordering paths selected for the restaurant.',
      'Third-party ordering and payment integrations scoped separately when needed.',
    ],
    link: { href: '/projects/restaurant-website', label: 'See the restaurant website demo and its current status.' },
  },
  {
    id: 'web-applications',
    title: 'Custom web application development',
    summary:
      'A browser-based application designed around a specific workflow, audience, and set of requirements.',
    deliverables: [
      'User flows and screen requirements defined before implementation.',
      'Interface and application behaviour matched to the agreed scope.',
      'Data, API, authentication, and operational needs assessed for the project.',
    ],
  },
];

export default function ServicesPage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">Services</p>
        <h1>Web development and software solutions.</h1>
        <p>
          5horizon scopes each project around its purpose, content, budget, and
          required features. Start with the essentials, then add optional work
          as your business is ready. The scope and quote are agreed before work
          starts.
        </p>
      </header>

      <div className="service-page-grid">
        {services.map((service) => (
          <article className="service-page-card" id={service.id} key={service.id}>
            <h2>{service.title}</h2>
            <p>{service.summary}</p>
            <ul className="plain-list">
              {service.deliverables.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {'link' in service && service.link ? (
              <Link className="text-link" href={service.link.href}>{service.link.label}</Link>
            ) : null}
          </article>
        ))}
      </div>

      <section className="content-section" aria-labelledby="process-heading">
        <h2 id="process-heading">A straightforward project process</h2>
        <ol className="process-list">
          <li><div><h3>Share the brief</h3><p>Describe the business goal, audience, pages, and must-have features.</p></div></li>
          <li><div><h3>Agree on scope</h3><p>Review content, integrations, priorities, and what is outside the first release.</p></div></li>
          <li><div><h3>Build and review</h3><p>Work through the agreed pages and behaviour, with a review before launch.</p></div></li>
          <li><div><h3>Prepare for launch</h3><p>Check the agreed routes, content, responsive layout, and deployment requirements.</p></div></li>
        </ol>
      </section>

      <section className="content-section" id="scope-and-quote" aria-labelledby="quote-heading">
        <h2 id="quote-heading">Affordable scope, clear quote</h2>
        <p>
          Share the budget range you are working with and the main outcome you
          need. The first release can focus on essential pages and features, with
          optional work planned for a later phase. Cost depends on the agreed
          pages, custom behaviour, content, and integrations, so there is no
          published flat price. You will review the scope and quote before work
          begins.
        </p>
        <div className="project-detail-actions">
          <WhatsAppLink className="button button-primary">Request a project quote</WhatsAppLink>
          <Link className="button button-secondary" href="/projects">Review the demos</Link>
        </div>
      </section>
    </PageFrame>
  );
}
