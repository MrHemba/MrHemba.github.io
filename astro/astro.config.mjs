import { defineConfig } from 'astro/config';

// Sitio publicado en GitHub Pages: https://mrhemba.github.io/
export default defineConfig({
  site: 'https://mrhemba.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
