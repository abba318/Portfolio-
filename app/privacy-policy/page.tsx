import type { Metadata } from 'next';
import Link from 'next/link';
import PageFrame from '@/components/PageFrame';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How horizon5 handles information when you contact us about a project.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <PageFrame>
      <header className="page-intro">
        <p className="eyebrow">Policies</p>
        <h1>Privacy Policy</h1>
        <p>This policy explains the information you choose to share when contacting horizon5 through this website.</p>
      </header>

      <section className="content-section">
        <h2>Information you provide</h2>
        <p>The Horizon5 website has no account sign-up or contact form. Its contact links let you start an email to help@horizon5.name.ng or ceo@horizon5.name.ng, or open WhatsApp at +234 807 986 8108. If you use one of those links, the email or WhatsApp provider receives the message and any information you choose to send, such as your name, contact details, business information, and project requirements. WhatsApp links may open with a pre-written enquiry message.</p>
      </section>
      <section className="content-section">
        <h2>How information is used</h2>
        <p>Messages that reach Horizon5 are used to respond to your enquiry and, if you choose to proceed, to discuss project scope, prepare a quote, and communicate about the project. The website does not ask for passwords or payment card details and does not provide a payment form.</p>
      </section>
      <section className="content-section">
        <h2>Cookies, analytics, and website storage</h2>
        <p>The Horizon5 website does not set or read cookies, use browser storage, or include analytics or advertising trackers. No Paystack checkout or other payment integration is embedded in this website.</p>
      </section>
      <section className="content-section">
        <h2>External services and links</h2>
        <p>Email and WhatsApp are third-party services. The website also links to separate public project demos and GitHub profiles; it does not embed those sites in Horizon5 pages. If you follow an external link, that provider may receive information about your visit and its own privacy policy applies. Horizon5 does not control those external services.</p>
      </section>
      <section className="content-section">
        <h2>Website hosting</h2>
        <p>Horizon5 is hosted on Vercel. The website itself does not collect or store visitor connection details. Vercel may process technical request information as part of hosting and delivering the site.</p>
      </section>
      <section className="content-section">
        <h2>Questions</h2>
        <p>For a privacy question or a request about information you have sent to horizon5, email <a className="text-link" href="mailto:help@horizon5.name.ng">help@horizon5.name.ng</a> or use the <Link className="text-link" href="/contact">contact page</Link>.</p>
      </section>
    </PageFrame>
  );
}
