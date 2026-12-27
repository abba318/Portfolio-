import type { Metadata } from 'next';
import Link from 'next/link';
import PageFrame from '@/components/PageFrame';
import WhatsAppLink from '@/components/WhatsAppLink';

export const metadata: Metadata = {
  title: 'About Sulaiman Mustafa, React Developer',
  description:
    'Meet Sulaiman Mustafa, React and Next.js developer and Founder & CEO of 5horizon, a Nigeria-based web development and software solutions business.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Sulaiman Mustafa and 5horizon',
    description:
      '5horizon builds business websites and software. Learn about React developer and founder Sulaiman Mustafa and explore the public demos.',
    url: '/about',
    type: 'profile',
  },
};

export default function AboutPage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">About 5horizon</p>
        <h1>A founder-led web development and software business.</h1>
        <p>
          5horizon is based in Nigeria and builds business websites,
          e-commerce storefronts, restaurant websites, and custom web
          applications.
        </p>
      </header>

      <section className="content-section" aria-labelledby="founder-heading">
        <h2 id="founder-heading">Sulaiman Mustafa — Founder &amp; CEO</h2>
        <p>
          Sulaiman Mustafa is a React and Next.js developer who leads 5horizon.
          His hands-on work spans responsive web interfaces, Node.js and
          PostgreSQL applications, Paystack payment flows, Gemini integrations,
          and Kotlin Android development. Project enquiries start with the
          business goal, intended users, available budget, and the features that
          need to work.
        </p>
        <Link className="text-link" href="/#skills">View the skill stack →</Link>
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
