import type { Metadata } from 'next';
import Link from 'next/link';
import PageFrame from '@/components/PageFrame';
import WhatsAppLink from '@/components/WhatsAppLink';

export const metadata: Metadata = {
  title: 'About Sulaiman Mustafa, Founder and CEO',
  description:
    'Meet Sulaiman Mustafa, Founder and CEO of horizon5 in Minna, Nigeria. Explore his React, Next.js, TypeScript, backend, payment, AI, and Android development experience.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Sulaiman Mustafa, Founder and CEO of horizon5',
    description:
      'Learn about Sulaiman Mustafa, the founder and CEO of horizon5, his technical skills, and the business website and software projects he builds.',
    url: '/about',
    type: 'profile',
  },
};

export default function AboutPage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">About the CEO</p>
        <h1>Sulaiman Mustafa, Founder and CEO of horizon5.</h1>
        <p>
          horizon5 is based in Minna, Niger State. It builds business websites,
          e-commerce storefronts, restaurant websites, and custom web
          applications for businesses in Abuja, Lagos, and across Nigeria.
        </p>
      </header>

      <section className="content-section" id="founder" aria-labelledby="founder-heading">
        <h2 id="founder-heading">Sulaiman Mustafa — Founder &amp; CEO</h2>
        <p>
          Sulaiman leads horizon5 and works directly with businesses to define
          the goal, audience, budget, and features for each project. His work
          spans responsive web interfaces, full-stack applications, payment
          integrations, AI features, and native Android development.
        </p>
        <ul className="plain-list">
          <li>Frontend: HTML, CSS, JavaScript, TypeScript, React, Next.js, and Tailwind CSS.</li>
          <li>Backend and data: Node.js, PostgreSQL, Prisma, and Docker Compose.</li>
          <li>Payments and integrations: Paystack, Nata APIs, Google sign-in, email, and Telegram.</li>
          <li>AI and Android: Google Gemini API, Kotlin, and Jetpack Compose.</li>
          <li>Delivery: responsive UI, accessibility basics, technical SEO, GitHub, and Vercel.</li>
        </ul>
        <p className="content-follow-up">
          GitHub profiles:{' '}
          <a className="text-link" href="https://github.com/abba318" target="_blank" rel="noopener noreferrer">abba318</a>
          {' · '}
          <a className="text-link" href="https://github.com/sulaimanmustafa718-wq" target="_blank" rel="noopener noreferrer">sulaimanmustafa718-wq</a>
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
          The public project pages describe two demos and clearly note the
          features that could not be verified.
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

      <section className="content-section" aria-labelledby="coverage-heading">
        <h2 id="coverage-heading">Where horizon5 works</h2>
        <p>
          Projects are supported from Minna and remotely across Nigeria,
          including Abuja, Lagos, and all 36 states and the Federal Capital
          Territory.
        </p>
        <Link className="text-link" href="/service-areas">View service coverage across Nigeria →</Link>
      </section>

      <div className="project-detail-actions">
        <WhatsAppLink className="button button-primary">Discuss a project on WhatsApp</WhatsAppLink>
        <Link className="button button-secondary" href="/services">Explore services</Link>
      </div>
    </PageFrame>
  );
}
