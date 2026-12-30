import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import FAQSection from '@/components/FAQSection';
import ProjectCard from '@/components/ProjectCard';
import SkillsSection from '@/components/SkillsSection';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import WhatsAppLink from '@/components/WhatsAppLink';
import { demoProjects } from '@/lib/projects';
import { AppWindow, Braces, ShoppingBag, UtensilsCrossed } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Web Development and Software Solutions in Nigeria | horizon5',
  description:
    'horizon5 builds budget-conscious business websites, e-commerce storefronts, restaurant websites, and custom web applications. Meet Sulaiman Mustafa and explore live demos.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'horizon5 | Web Development and Software Solutions',
    description:
      'Budget-conscious business websites, e-commerce storefronts, restaurant websites, and custom web applications by horizon5 in Nigeria.',
    url: '/',
    type: 'website',
  },
};

const services = [
  {
    title: 'Business websites',
    body: 'Clear, responsive pages for businesses that need to explain what they do and make it easy to get in touch.',
    href: '/services#business-websites',
    Icon: AppWindow,
  },
  {
    title: 'E-commerce storefronts',
    body: 'Product catalogues, category browsing, cart interfaces, and checkout requirements scoped to the business.',
    href: '/services#e-commerce',
    Icon: ShoppingBag,
  },
  {
    title: 'Restaurant websites',
    body: 'Restaurant pages that put menus and visitor actions such as reservations or ordering within easy reach.',
    href: '/services#restaurant-websites',
    Icon: UtensilsCrossed,
  },
  {
    title: 'Custom web applications',
    body: 'Purpose-built browser applications planned around the people, workflows, and integrations involved.',
    href: '/services#web-applications',
    Icon: Braces,
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="hero-section">
          <Image
            className="hero-background-image"
            src="/images/horizon5-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">horizon5 · Nigeria</p>
              <h1>Websites and software built around your business.</h1>
              <p className="hero-lede">
                horizon5 builds business websites, e-commerce storefronts,
                restaurant websites, and custom web applications. Sulaiman
                Mustafa is the Founder &amp; CEO and a React developer working
                with Next.js and TypeScript. Projects can start with the
                features that fit your budget and grow in later phases.
              </p>
              <div className="action-row">
                <Link className="button button-primary" href="/projects">Explore projects</Link>
                <WhatsAppLink className="button button-secondary">
                  Discuss a project on WhatsApp
                </WhatsAppLink>
              </div>
              <p className="hero-location">Based in Minna · Serving Abuja, Lagos, and Nigeria remotely</p>
            </div>
            <aside className="hero-index" aria-label="horizon5 at a glance">
              <p className="eyebrow">What we build</p>
              <ul>
                <li>Business websites</li>
                <li>Online storefronts</li>
                <li>Restaurant websites</li>
                <li>Custom web apps</li>
              </ul>
              <div className="hero-founder">
                <span>Founder &amp; CEO</span>
                <strong>Sulaiman Mustafa</strong>
                <span>React &amp; Next.js Developer</span>
              </div>
            </aside>
          </div>
        </section>

        <section className="section section-projects" id="projects" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-heading section-heading-row">
              <div>
                <p className="eyebrow">Public demonstrations</p>
                <h2 id="projects-title">Explore the work</h2>
                <p>Open the demos or read what is visible in each project.</p>
              </div>
              <Link className="text-link section-heading-link" href="/projects">All projects →</Link>
            </div>
            <div className="project-grid">
              {demoProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
            </div>
          </div>
        </section>

        <section className="section section-muted" aria-labelledby="feedback-title">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Customer feedback</p>
              <h2 id="feedback-title">Feedback from customers</h2>
              <p>Customer reviews and testimonials are not currently published.</p>
            </div>
          </div>
        </section>

        <section className="section section-muted" aria-labelledby="services-title">
          <div className="container">
            <div className="section-heading section-heading-row">
              <div>
                <p className="eyebrow">Services</p>
                <h2 id="services-title">Practical web work for businesses</h2>
                <p>Start with the problem to solve, then agree on the pages and features that fit.</p>
              </div>
              <Link className="text-link section-heading-link" href="/services">View services →</Link>
            </div>
            <div className="service-grid">
              {services.map((service, index) => (
                <article className="service-item" key={service.title}>
                  <div className="service-item-topline">
                    <span className="service-icon" aria-hidden="true"><service.Icon size={21} strokeWidth={1.7} /></span>
                    <span className="service-number">0{index + 1}</span>
                  </div>
                  <h3><Link href={service.href}>{service.title}</Link></h3>
                  <p>{service.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SkillsSection />

        <section className="section founder-section" id="founder" aria-labelledby="founder-title">
          <div className="container founder-layout">
            <div>
              <p className="eyebrow">Founder</p>
              <h2 id="founder-title">Sulaiman Mustafa</h2>
              <p className="founder-role">Founder &amp; CEO · React &amp; Next.js Developer</p>
            </div>
            <div className="founder-copy">
              <p>
                horizon5 is a web development and software solutions
                business based in Minna, Niger State. Sulaiman leads project
                conversations and works with clients to define what needs to be
                built. His stack includes React, Next.js, TypeScript, Node.js,
                PostgreSQL, Paystack, Gemini, and Kotlin.
              </p>
              <Link className="text-link" href="/about">More about the founder and business →</Link>
            </div>
          </div>
        </section>

        <FAQSection />

        <section className="contact-band" aria-labelledby="contact-band-title">
          <div className="container contact-band-inner">
            <div>
              <p className="eyebrow">Have a project in mind?</p>
              <h2 id="contact-band-title">Start with a clear brief.</h2>
              <p>Share what you want to build and the constraints that matter.</p>
            </div>
            <div className="action-row">
              <Link className="button button-secondary" href="/contact">What to include</Link>
              <WhatsAppLink className="button button-primary">Discuss a project on WhatsApp</WhatsAppLink>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
