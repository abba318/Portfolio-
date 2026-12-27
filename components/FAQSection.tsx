import { faqs, structuredData, SITE_URL } from '@/lib/site';
import Link from 'next/link';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.schemaAnswer,
    },
  })),
};

export default function FAQSection() {
  return (
    <section className="section section-muted" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="section-heading">
          <p className="eyebrow">Before you get in touch</p>
          <h2 id="faq-title">Project questions</h2>
          <p>Clear answers about the demos, scope, and how to start a conversation.</p>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <div className="faq-answer">
                <p>
                  {item.answer}{' '}
                  {'link' in item && item.link ? (
                    <Link href={item.link.href}>{item.link.label}</Link>
                  ) : null}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData(faqSchema) }}
      />
    </section>
  );
}
