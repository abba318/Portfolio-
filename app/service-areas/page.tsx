import type { Metadata } from 'next';
import PageFrame from '@/components/PageFrame';
import WhatsAppLink from '@/components/WhatsAppLink';
import { SITE_URL } from '@/lib/site';

const states = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa',
  'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti',
  'Enugu', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
  'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun',
  'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba',
  'Yobe', 'Zamfara',
];

export const metadata: Metadata = {
  title: 'Service Areas Across Nigeria',
  description:
    'horizon5 is based in Minna and provides remote web development services in Abuja, Lagos, and all 36 Nigerian states and the Federal Capital Territory.',
  alternates: { canonical: '/service-areas' },
  openGraph: {
    title: 'horizon5 Service Areas Across Nigeria',
    description:
      'Explore web development and software project coverage in Minna, Abuja, Lagos, and across Nigeria.',
    url: `${SITE_URL}/service-areas`,
    type: 'website',
  },
};

export default function ServiceAreasPage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">Service areas</p>
        <h1>Web development support across Nigeria.</h1>
        <p>
          horizon5 is based in Minna, Niger State, and works remotely with
          businesses in Abuja, Lagos, and all 36 Nigerian states and the
          Federal Capital Territory.
        </p>
      </header>

      <section className="content-section" aria-labelledby="cities-heading">
        <h2 id="cities-heading">Minna, Abuja, and Lagos</h2>
        <p>
          Start a project conversation from any of these cities. Project
          planning, design, development, and review can be handled remotely.
          The city list describes service coverage, not offices in each city.
        </p>
        <div className="coverage-city-grid">
          <article className="coverage-city">
            <h3>Minna</h3>
            <p>Niger State · horizon5 base</p>
          </article>
          <article className="coverage-city">
            <h3>Abuja</h3>
            <p>Federal Capital Territory</p>
          </article>
          <article className="coverage-city">
            <h3>Lagos</h3>
            <p>Lagos State</p>
          </article>
        </div>
      </section>

      <section className="content-section" aria-labelledby="states-heading">
        <h2 id="states-heading">All 36 Nigerian states</h2>
        <p>Remote project services are available across every state:</p>
        <ul className="coverage-state-list">
          {states.map((state) => <li key={state}>{state}</li>)}
        </ul>
        <article className="coverage-fct">
          <h3>Federal Capital Territory</h3>
          <p>Abuja</p>
        </article>
      </section>

      <section className="content-section" aria-labelledby="coverage-contact-heading">
        <h2 id="coverage-contact-heading">Discuss a project in your area</h2>
        <p>
          Share your business goal, must-have features, budget range, and
          preferred timing. horizon5 will help define a practical scope before
          preparing a quote.
        </p>
        <div className="project-detail-actions">
          <WhatsAppLink className="button button-primary">Discuss a project on WhatsApp</WhatsAppLink>
        </div>
      </section>
    </PageFrame>
  );
}
