export const site = {
  name: 'Mateo Laureano Hernández',
  shortName: 'Mateo Laureano',
  initials: 'ML',
  role: 'Full Stack Developer',
  location: 'Belén, Catamarca, Argentina',
  email: 'mateolaureano13@gmail.com',
  waNumber: '5493834013077',
  github: 'https://github.com/mateolaureano-dev',
  githubHandle: 'mateolaureano-dev',
  studio: { name: 'Tomcom Software Lab', url: 'https://tomcomsoftware.com' },
  cvPath: '/cv/mateo-laureano-hernandez-cv.pdf',
} as const;

export const waLink = (msg: string) =>
  `https://wa.me/${site.waNumber}?text=${encodeURIComponent(msg)}`;

export const mailLink = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
