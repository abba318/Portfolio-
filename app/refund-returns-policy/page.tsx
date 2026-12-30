import type { Metadata } from 'next';
import Link from 'next/link';
import PageFrame from '@/components/PageFrame';

export const metadata: Metadata = {
  title: 'Refund and Returns Policy',
  description: 'Refund and cancellation information for custom web development and software services from horizon5.',
  alternates: { canonical: '/refund-returns-policy' },
};

export default function RefundReturnsPolicyPage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">Policies</p>
        <h1>Refund and Returns Policy</h1>
        <p>horizon5 provides custom web development and software services. This policy explains how cancellations and refund requests are handled.</p>
      </header>

      <section className="content-section">
        <h2>Deposits before work begins</h2>
        <p>Deposits are refundable if a project is cancelled before project work begins. Any refund is subject to transaction charges disclosed to you.</p>
      </section>
      <section className="content-section">
        <h2>Cancellation after work begins</h2>
        <p>Once project work begins, the value of work already completed is non-refundable. If a project is cancelled, unused payments may be refunded after deducting the value of work completed.</p>
      </section>
      <section className="content-section">
        <h2>Project-specific terms</h2>
        <p>A project agreement may contain additional written terms. Those terms apply to that project alongside this policy.</p>
      </section>
      <section className="content-section">
        <h2>How to contact us</h2>
        <p>Email <a className="text-link" href="mailto:help@horizon5.name.ng">help@horizon5.name.ng</a> or use the <Link className="text-link" href="/contact">contact page</Link>. Include your name and project details so the request can be identified.</p>
      </section>
    </PageFrame>
  );
}
