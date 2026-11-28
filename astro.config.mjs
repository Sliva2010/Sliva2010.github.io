import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sliva2010.github.io',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
