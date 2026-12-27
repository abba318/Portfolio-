import Link from 'next/link';
import WhatsAppLink from '@/components/WhatsAppLink';

const links = [
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/service-areas', label: 'Coverage' },
];

export default function SiteHeader() {
  return (
    <>
      <Link className="skip-link" href="#main-content">Skip to content</Link>
      <header className="site-header">
        <div className="site-header-inner">
        <Link className="brand-lockup" href="/" aria-label="horizon5 home">
          <span className="brand-mark" aria-hidden="true">H5</span>
          <span className="brand-copy">
            <span className="brand-name">horizon5</span>
            <span className="brand-subtitle">Web development &amp; software</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <Link href={link.href} key={link.href}>{link.label}</Link>
          ))}
        </nav>

        <WhatsAppLink
          className="button button-whatsapp header-whatsapp"
          label="Discuss a project with horizon5 on WhatsApp"
        >
          Discuss a project
        </WhatsAppLink>

        <details className="mobile-nav">
          <summary aria-label="Toggle navigation menu">
            <span className="menu-lines" aria-hidden="true"><i /><i /><i /></span>
            <span className="visually-hidden">Menu</span>
          </summary>
          <nav className="mobile-nav-panel" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link href={link.href} key={link.href}>{link.label}</Link>
            ))}
            <WhatsAppLink
              className="button button-whatsapp"
              label="Discuss a project with horizon5 on WhatsApp"
            >
              Discuss a project
            </WhatsAppLink>
          </nav>
        </details>
        </div>
      </header>
    </>
  );
}
