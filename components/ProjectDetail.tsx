import Image from 'next/image';
import Link from 'next/link';
import PageFrame from '@/components/PageFrame';
import WhatsAppLink from '@/components/WhatsAppLink';
import type { DemoProject } from '@/lib/projects';
import { BRAND_NAME, FOUNDER_NAME, SITE_URL, structuredData } from '@/lib/site';

export default function ProjectDetail({ project }: { project: DemoProject }) {
  const projectUrl = `${SITE_URL}/projects/${project.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${projectUrl}#project`,
    name: project.title,
    description: project.summary,
    url: projectUrl,
    creator: { '@id': `${SITE_URL}/#founder` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    subjectOf: {
      '@type': 'WebSite',
      url: project.demoUrl,
      name: project.demoName,
    },
  };

  return (
    <PageFrame>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/projects">Projects</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{project.shortTitle}</span>
      </nav>

      <article className="project-detail">
        <header className="project-detail-head">
          <div>
            <p className="eyebrow">Live demo case study</p>
            <h1>{project.title}</h1>
            <p className="lede">{project.summary}</p>
          </div>
          <p className="project-status"><strong>Demo status:</strong> {project.status}</p>
        </header>

        <figure>
          <Image
            className="project-detail-image"
            src={project.image}
            alt={project.imageAlt}
            width={1280}
            height={640}
            priority
            sizes="(max-width: 760px) 100vw, 72rem"
          />
          <figcaption className="image-caption">
            Screenshot from the public demo. Example business content belongs to the demonstration.
          </figcaption>
        </figure>

        <div className="project-detail-grid">
          <section aria-labelledby="project-overview">
            <h2 id="project-overview">Project overview</h2>
            <p>{project.overview}</p>
          </section>
          <section aria-labelledby="project-problem">
            <h2 id="project-problem">Problem it addresses</h2>
            <p>{project.problem}</p>
          </section>
          <section aria-labelledby="project-features">
            <h2 id="project-features">Implemented features observed</h2>
            <ul className="feature-list">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
          <section aria-labelledby="project-role">
            <h2 id="project-role">Role and implementation decisions</h2>
            <dl className="project-stack-list">
              {project.stack.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
            <p><strong>Role:</strong> {FOUNDER_NAME} — web development for {BRAND_NAME}.</p>
            <ul className="feature-list">
              {project.decisions.map((decision) => <li key={decision}>{decision}</li>)}
            </ul>
          </section>
        </div>

        <div className="project-detail-actions">
          <a
            className="button button-primary"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live demo in a new tab`}
          >
            Open live demo ↗
          </a>
          <WhatsAppLink
            className="button button-secondary"
            message={project.enquiryMessage}
            label={`Discuss a similar ${project.title} project with horizon5 on WhatsApp`}
          >
            Enquire about a similar project
          </WhatsAppLink>
          <Link className="button button-secondary" href="/services">Explore services</Link>
        </div>
        {project.testAccess ? (
          <aside className="demo-access-panel" aria-label="Restaurant demo staff access">
            <p className="eyebrow">Try the restaurant demo</p>
            <p>{project.testAccess.note}</p>
            <a
              className="text-link"
              href={new URL(project.testAccess.path, project.demoUrl).toString()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open staff sign-in ↗
            </a>
            <dl className="demo-credentials">
              <div><dt>Demo email</dt><dd><code>{project.testAccess.email}</code></dd></div>
              <div><dt>Demo password</dt><dd><code>{project.testAccess.password}</code></dd></div>
            </dl>
          </aside>
        ) : null}
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(schema) }} />
    </PageFrame>
  );
}
