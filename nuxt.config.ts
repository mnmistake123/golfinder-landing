import { legal } from './legal.config';

const { published, ...details } = legal;
const missing = Object.entries(details).filter(([, value]) => !value);
if (published && missing.length) {
  throw new Error(`Faltan datos legales en legal.config.ts: ${missing.map(([key]) => key).join(', ')}`);
}

// Con published en false, para verlas en tu computadora: LEGAL_DRAFT=1 npm run generate
const showLegal = published || process.env.LEGAL_DRAFT === '1';
const legalPages = ['/privacidad', '/eliminar-cuenta'];

export default defineNuxtConfig({
  compatibilityDate: '2024-12-18',
  css: ['~/assets/css/main.css'],
  experimental: { appManifest: false },
  runtimeConfig: { public: { showLegal } },
  hooks: {
    'pages:extend'(pages) {
      if (showLegal) return;
      const visible = pages.filter(page => !legalPages.includes(page.path));
      pages.splice(0, pages.length, ...visible);
    },
  },
  nitro: {
    prerender: { routes: ['/', '/organiza', '/redirection', ...(showLegal ? legalPages : [])] },
  },
});
