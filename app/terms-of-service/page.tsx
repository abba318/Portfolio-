import type { Metadata } from 'next';
import Link from 'next/link';
import PageFrame from '@/components/PageFrame';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms for using the horizon5 website and discussing web development and software projects.',
  alternates: { canonical: '/terms-of-service' },
};

export default function TermsOfServicePage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">Policies</p>
        <h1>Terms of Service</h1>
        <p>These terms cover use of the horizon5 website and the starting point for project discussions.</p>
      </header>

      <section className="content-section">
        <h2>Using this website</h2>
        <p>You may use this website to learn about horizon5, view public project demonstrations, and contact us. Please use the site lawfully and do not interfere with its operation or attempt unauthorized access.</p>
      </section>
      <section className="content-section">
        <h2>Project proposals and agreements</h2>
        <p>Website content describes the kinds of work horizon5 offers. It is not a fixed price list or a promise that a particular feature, integration, or delivery date is included in a project. Before work begins, the parties discuss and agree the project scope, deliverables, price, schedule, payment arrangements, and any project-specific conditions in writing.</p>
      </section>
      <section className="content-section">
        <h2>Project demonstrations</h2>
        <p>Examples and demonstrations on this website illustrate interface and software capabilities. They are not representations of customer results or guarantees that a demonstration includes production payment, fulfilment, or other third-party services.</p>
      </section>
      <section className="content-section">
        <h2>Third-party services</h2>
        <p>Some project work may involve services operated by other providers. Their own terms and availability apply to those services. Any third-party integration included in a project is described in the agreed scope.</p>
      </section>
      <section className="content-section">
        <h2>Contact</h2>
        <p>For questions about these terms, contact <a className="text-link" href="mailto:help@horizon5.name.ng">help@horizon5.name.ng</a> or use the <Link className="text-link" href="/contact">contact page</Link>.</p>
      </section>
    </PageFrame>
  );
}
