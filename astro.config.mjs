// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO: replace with the final custom domain once registered
export default defineConfig({
  site: 'https://mateolaureano.dev',
  trailingSlash: 'never',
  build: { format: 'directory' },
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-AR', en: 'en' } } }),
  ],
  vite: { plugins: [tailwindcss()] },
});
