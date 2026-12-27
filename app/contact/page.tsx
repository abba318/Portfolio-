import type { Metadata } from 'next';
import Link from 'next/link';
import PageFrame from '@/components/PageFrame';
import WhatsAppLink from '@/components/WhatsAppLink';

export const metadata: Metadata = {
  title: 'Contact and Project Quotes',
  description:
    'Contact horizon5 on WhatsApp to discuss an affordable business website, e-commerce storefront, restaurant website, or custom web application.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact horizon5 on WhatsApp',
    description:
      'Start a project conversation with Sulaiman Mustafa, Founder and CEO of horizon5.',
    url: '/contact',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">Contact</p>
        <h1>Discuss a website or software project.</h1>
        <p>
          Send a WhatsApp message to Sulaiman Mustafa, Founder &amp; CEO of
          horizon5. Share what you want to build and the constraints that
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
