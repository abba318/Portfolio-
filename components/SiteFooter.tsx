import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { BRAND_NAME, FOUNDER_NAME } from '@/lib/site';
import WhatsAppLink from '@/components/WhatsAppLink';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link className="footer-brand" href="/">{BRAND_NAME}</Link>
          <p>Web development and software solutions in Nigeria.</p>
          <p className="footer-founder">{FOUNDER_NAME} · Founder &amp; CEO · React Developer</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link href="/services">Services</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/service-areas">Service areas</Link>
          <a href="https://github.com/abba318" target="_blank" rel="noopener noreferrer">GitHub · abba318</a>
          <a href="https://github.com/sulaimanmustafa718-wq" target="_blank" rel="noopener noreferrer">GitHub · Sulaiman Mustafa</a>
        </nav>
        <nav className="footer-nav footer-policy-nav" aria-label="Policies">
          <Link href="/terms-of-service">Terms of Service</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/refund-returns-policy">Refund and Returns Policy</Link>
        </nav>
        <a className="text-link" href="mailto:help@horizon5.name.ng">Email support</a>
        <WhatsAppLink className="text-link">WhatsApp project enquiries</WhatsAppLink>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {BRAND_NAME}</span>
        <span>Based in Nigeria</span>
      </div>
      <WhatsAppLink
        className="floating-whatsapp"
        label="Chat with horizon5 on WhatsApp"
      >
        <MessageCircle size={20} strokeWidth={2} aria-hidden="true" />
        <span>WhatsApp</span>
      </WhatsAppLink>
    </footer>
  );
}
