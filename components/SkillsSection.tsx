const skillGroups = [
  {
    title: 'Web development',
    items: [
      {
        name: 'React 19 and Next.js',
        detail: 'Reusable interfaces and App Router sites across Next.js 14 and 15 projects.',
      },
      {
        name: 'TypeScript and JavaScript',
        detail: 'Typed application code, browser interactions, and server-side features.',
      },
      {
        name: 'HTML, CSS, and Tailwind CSS',
        detail: 'Semantic markup, custom styling, and mobile-first layouts.',
      },
    ],
  },
  {
    title: 'Backend and data',
    items: [
      {
        name: 'Node.js and API routes',
        detail: 'Server-side application logic, route handlers, and external API connections.',
      },
      {
        name: 'PostgreSQL and Prisma',
        detail: 'Relational data models and database-backed application features.',
      },
      {
        name: 'Docker Compose',
        detail: 'Local development services for full-stack applications.',
      },
    ],
  },
  {
    title: 'Payments and integrations',
    items: [
      {
        name: 'Paystack',
        detail: 'Checkout, payment verification, wallet funding, and signed webhooks.',
      },
      {
        name: 'Provider APIs',
        detail: 'Nata fulfilment and status integrations for airtime, data, and exam PINs.',
      },
      {
        name: 'Sign-in and notifications',
        detail: 'Google OAuth, transactional email, Telegram alerts, and QR-code verification.',
      },
    ],
  },
  {
    title: 'AI and automation',
    items: [
      {
        name: 'Google Gemini API',
        detail: 'A plan finder and an admin assistant connected to approved app actions.',
      },
      {
        name: 'Operational workflows',
        detail: 'Admin tools, reporting, payment reconciliation, and order status updates.',
      },
    ],
  },
  {
    title: 'Android development',
    items: [
      {
        name: 'Kotlin and Jetpack Compose',
        detail: 'Native Android app development, including a radio application project.',
      },
    ],
  },
  {
    title: 'Product quality and delivery',
    items: [
      {
        name: 'Business and commerce flows',
        detail: 'Storefronts, restaurant ordering paths, VTU sales, wallets, and admin dashboards.',
      },
      {
        name: 'Responsive UI and accessibility basics',
        detail: 'Semantic structure, keyboard navigation, visible focus, and comfortable touch targets.',
      },
      {
        name: 'Technical SEO',
        detail: 'Page metadata, structured data, internal links, robots.txt, and XML sitemaps.',
      },
      {
        name: 'GitHub and Vercel',
        detail: 'Source control and production deployment for web projects.',
      },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section className="section section-muted skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Skills and stack</p>
          <h2 id="skills-title">From business websites to connected applications.</h2>
          <p>
            Hands-on work across web, backend, payment, AI, and Android projects,
            with a focus on practical features people can use.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
