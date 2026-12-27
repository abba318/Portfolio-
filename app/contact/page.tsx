import type { Metadata } from 'next';
import Link from 'next/link';
import PageFrame from '@/components/PageFrame';
import WhatsAppLink from '@/components/WhatsAppLink';

export const metadata: Metadata = {
  title: 'Contact and Project Quotes',
  description:
    'Contact horizon5 by email or WhatsApp to discuss an affordable business website, e-commerce storefront, restaurant website, or custom web application.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact horizon5',
    description:
      'Email horizon5 or contact Sulaiman Mustafa, Founder and CEO, on WhatsApp to discuss a project.',
    url: '/contact',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">Contact</p>
        <h1>Contact horizon5 about a website or software project.</h1>
        <p>
          Email the support team or contact Sulaiman Mustafa, Founder and CEO,
          on WhatsApp. Share what you want to build and the constraints that
          will shape the scope.
        </p>
        <div className="project-detail-actions">
          <WhatsAppLink className="button button-primary">Discuss a project on WhatsApp</WhatsAppLink>
          <Link className="button button-secondary" href="/services">Review services</Link>
        </div>
      </header>

      <section className="contact-info-grid" aria-label="Project enquiry details">
        <article className="contact-info-block">
          <h2>WhatsApp</h2>
          <p><a className="text-link" href="https://wa.me/2348079868108" target="_blank" rel="noopener noreferrer">+234 807 986 8108</a></p>
          <p>Use the project button above to open WhatsApp with a short message already filled in.</p>
        </article>
        <article className="contact-info-block">
          <h2>Support email</h2>
          <p><a className="text-link" href="mailto:help@horizon5.name.ng">help@horizon5.name.ng</a></p>
          <p>For project questions, support, and general enquiries.</p>
        </article>
        <article className="contact-info-block">
          <h2>CEO email</h2>
          <p><a className="text-link" href="mailto:ceo@horizon5.name.ng">ceo@horizon5.name.ng</a></p>
          <p>For direct messages to Sulaiman Mustafa, Founder and CEO.</p>
        </article>
        <article className="contact-info-block">
          <h2>What to include</h2>
          <p>Business goal, intended users, required pages and features, existing domain or site, available content, budget range, and preferred timing.</p>
        </article>
        <article className="contact-info-block">
          <h2>Based in</h2>
          <p>Minna, Niger State. Project support is available remotely across Nigeria.</p>
        </article>
        <article className="contact-info-block">
          <h2>Before a quote</h2>
          <p>Project scope and integrations are discussed first. Pricing depends on the agreed work; there is no fixed public price list.</p>
        </article>
      </section>
    </PageFrame>
  );
}
