import type { Metadata } from 'next';
import ProjectCard from '@/components/ProjectCard';
import PageFrame from '@/components/PageFrame';
import { demoProjects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Projects and Live Website Demos',
  description:
    'Explore the clothing e-commerce storefront and restaurant website demos built by horizon5, with verified features and clear demo status.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects and Live Website Demos | horizon5',
    description:
      'Read the case studies and open the live clothing storefront and restaurant website demos.',
    url: '/projects',
    type: 'website',
  },
};

export default function ProjectsPage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">Project evidence</p>
        <h1>Live website demos.</h1>
        <p>
          These two public demonstrations show storefront and restaurant
          website interfaces. Their case studies distinguish visible controls
          from features that were not verified. Each case study also outlines
          its technology stack, data handling, and any supplied demo access.
        </p>
      </header>
      <div className="project-grid">
        {demoProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </PageFrame>
  );
}
