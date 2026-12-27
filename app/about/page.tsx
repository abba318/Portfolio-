import type { Metadata } from 'next';
import Link from 'next/link';
import PageFrame from '@/components/PageFrame';
import WhatsAppLink from '@/components/WhatsAppLink';

export const metadata: Metadata = {
  title: 'About the Founder',
  description:
    'Meet Sulaiman Mustafa, Founder & CEO of Web3Horizon MS, a Nigeria-based web development and software solutions business.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Sulaiman Mustafa and Web3Horizon MS',
    description:
      'Web3Horizon MS builds business websites and software. Learn about founder Sulaiman Mustafa and explore the public demos.',
    url: '/about',
    type: 'profile',
  },
};

export default function AboutPage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">About Web3Horizon MS</p>
        <h1>A founder-led web development and software business.</h1>
        <p>
          Web3Horizon MS is based in Nigeria and builds business websites,
          e-commerce storefronts, restaurant websites, and custom web
          applications.
        </p>
      </header>

      <section className="content-section" aria-labelledby="founder-heading">
        <h2 id="founder-heading">Sulaiman Mustafa — Founder &amp; CEO</h2>
        <p>
          Sulaiman Mustafa leads Web3Horizon MS. Project enquiries start with a
          direct conversation about the business goal, intended users, required
          pages, and the features that need to work.
        </p>
      </section>

      <section className="content-section" aria-labelledby="work-heading">
        <h2 id="work-heading">What the business builds</h2>
        <ul className="plain-list">
          <li>Business websites that explain a service and make contact straightforward.</li>
          <li>E-commerce storefronts with product browsing and shopping flows scoped to the business.</li>
          <li>Restaurant websites with menu, reservation, and ordering paths as required.</li>
          <li>Custom web applications planned around a defined business workflow.</li>
        </ul>
        <p className="content-follow-up">
          The public project pages describe two live demos and note which parts
          could not be verified during review.
        </p>
        <Link className="text-link" href="/projects">Review the project demos →</Link>
      </section>

      <section className="content-section" aria-labelledby="approach-heading">
        <h2 id="approach-heading">How project work starts</h2>
        <p>
          First, agree on the goal and the smallest useful scope. Then list the
          pages, content, integrations, and acceptance needs before estimating
          the work. The build is reviewed against that agreed scope before
          launch.
        </p>
      </section>

      <div className="project-detail-actions">
        <WhatsAppLink className="button button-primary">Discuss a project on WhatsApp</WhatsAppLink>
        <Link className="button button-secondary" href="/services">Explore services</Link>
      </div>
    </PageFrame>
  );
}
