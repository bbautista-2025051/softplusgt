import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://softplusgt.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.8,
      lastmod: new Date('2026-12-08'),
    }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
  compressHTML: true,
});
