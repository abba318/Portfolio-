import Link from 'next/link';
import { COMPANY_NAME, FOUNDER_NAME } from '@/lib/site';
import WhatsAppLink from '@/components/WhatsAppLink';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link className="footer-brand" href="/">{COMPANY_NAME}</Link>
          <p>Web development and software solutions in Nigeria.</p>
          <p className="footer-founder">{FOUNDER_NAME} · Founder &amp; CEO</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link href="/services">Services</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <WhatsAppLink className="text-link">WhatsApp project enquiries</WhatsAppLink>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {COMPANY_NAME}</span>
        <span>Based in Nigeria</span>
      </div>
    </footer>
  );
}
