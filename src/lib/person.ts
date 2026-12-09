import { site } from '../config/site';

/** Schema.org Person for Mateo. No phone, DNI or birth date (privacy rules). */
export function personLd(opts: { siteUrl: URL; image: string; jobTitle: string; description?: string }) {
  return {
    '@type': 'Person',
    '@id': new URL('/#person', opts.siteUrl).href,
    name: site.name,
    jobTitle: opts.jobTitle,
    url: new URL('/', opts.siteUrl).href,
    image: opts.image,
    email: `mailto:${site.email}`,
    ...(opts.description ? { description: opts.description } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Belén',
      addressRegion: 'Catamarca',
      addressCountry: 'AR',
    },
    sameAs: [site.github, site.studio.url],
    knowsAbout: ['TypeScript', 'React', 'Astro', 'Node.js', 'Firebase', 'Python', 'Web security', 'AI-assisted development'],
    alumniOf: { '@type': 'EducationalOrganization', name: 'Instituto Técnico Superior Teclab' },
  };
}
