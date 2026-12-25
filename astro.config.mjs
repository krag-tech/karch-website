import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://karch.krag.lk',
  trailingSlash: 'always',
  // Addresses from version 1 of these docs.
  redirects: Object.fromEntries(Object.entries({ introduction: '', installation: 'install/', routes: 'pages/', controllers: 'pages/', requests: 'pages/', 'special-functions': 'reference/', 'database-queries': 'queries/', migrations: 'tables/', 'error-handling': 'pages/' }).map(([old, to]) => [`/${old}/`, `/docs/${to}`])),
  integrations: [
    starlight({
      title: 'Karch',
      description: 'A small, whole PHP framework.',
      favicon: '/favicon.svg',
      customCss: ['./src/styles/docs.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/krag-tech/KARCH-Framework' }],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://karch.krag.lk/share.jpg' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://karch.krag.lk/share.jpg' } },
      ],
      sidebar: [
        { label: 'Start', items: ['docs', 'docs/install', 'docs/first-app', 'docs/folders'] },
        { label: 'Building', items: ['docs/crud', 'docs/pages', 'docs/models', 'docs/queries', 'docs/tables'] },
        { label: 'Included', items: ['docs/login', 'docs/uploads', 'docs/cache', 'docs/testing'] },
        { label: 'Going live', items: ['docs/deploy', 'docs/security'] },
        { label: 'Look up', items: ['docs/reference', 'docs/from-sroute', 'docs/upgrade'] },
      ],
    }),
  ],
});
