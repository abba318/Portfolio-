const skillGroups = [
  {
    title: 'React development',
    items: [
      {
        name: 'React 19',
        detail: 'Reusable components for page content, navigation, project cards, and FAQs.',
      },
      {
        name: 'Next.js 15 App Router',
        detail: 'Static public routes, shared layouts, page metadata, and image delivery.',
      },
      {
        name: 'TypeScript',
        detail: 'Typed page components, project data, and site configuration.',
      },
    ],
  },
  {
    title: 'Responsive web interfaces',
    items: [
      {
        name: 'HTML and CSS',
        detail: 'Semantic page structure and responsive layouts for phones, tablets, and desktop.',
      },
      {
        name: 'Accessibility basics',
        detail: 'Keyboard-friendly navigation, visible focus, labels, and comfortable touch targets.',
      },
    ],
  },
  {
    title: 'Technical SEO',
    items: [
      {
        name: 'Page metadata',
        detail: 'Unique titles and descriptions, canonical URLs, and Open Graph previews.',
      },
      {
        name: 'Crawlable site structure',
        detail: 'XML sitemap, robots.txt, internal links, and JSON-LD for the founder and business.',
      },
    ],
  },
  {
    title: 'Business website projects',
    items: [
      {
        name: 'E-commerce storefronts',
        detail: 'The clothing demo shows catalogue browsing, category filters, sorting, quick view, and cart controls.',
      },
      {
        name: 'Restaurant websites',
        detail: 'The restaurant demo shows a landing page and menu, reservation, cart, and order paths; its menu API issue is documented.',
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
          <h2 id="skills-title">React developer with a practical web stack.</h2>
          <p>
            Technologies and work areas visible in this portfolio and its public project examples.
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
