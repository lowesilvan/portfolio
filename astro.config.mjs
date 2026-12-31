import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lowesilvan.github.io',
  // The site used to live under /portfolio; keep those links working.
  redirects: {
    '/portfolio': '/',
    '/portfolio/projects': '/projects/',
    '/portfolio/resume': '/resume/',
    '/portfolio/contact': '/contact/',
  },
});
