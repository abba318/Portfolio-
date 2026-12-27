import Image from 'next/image';
import Link from 'next/link';
import WhatsAppLink from '@/components/WhatsAppLink';
import type { DemoProject } from '@/lib/projects';

export default function ProjectCard({ project }: { project: DemoProject }) {
  return (
    <article className="project-card">
      <Link className="project-image-link" href={`/projects/${project.slug}`}>
        <Image
          className="project-image"
          src={project.image}
          alt={project.imageAlt}
          width={1280}
          height={640}
          sizes="(max-width: 760px) 100vw, (max-width: 1120px) 50vw, 560px"
        />
      </Link>
      <div className="project-card-content">
        <p className="eyebrow">Live demo · {project.demoName}</p>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <div className="project-card-actions">
          <Link className="text-link" href={`/projects/${project.slug}`}>Read the case study</Link>
          <a
            className="text-link"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live demo in a new tab`}
          >
            Open live demo ↗
          </a>
          <WhatsAppLink
            className="text-link"
            message={project.enquiryMessage}
            label={`Ask Web3Horizon MS about a similar ${project.title} project on WhatsApp`}
          >
            Enquire about a similar project
          </WhatsAppLink>
        </div>
      </div>
    </article>
  );
}
