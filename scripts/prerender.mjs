import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';
import { getPageMetadata, canonicalUrl, prerenderedRoutes } from '../src/utils/seo.js';
import { site } from '../src/data/site.js';

const root = process.cwd();
const dist = path.join(root, 'dist');
const env = loadEnv('production', root, '');
const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || site.siteUrl).replace(/\/$/, '');
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const serverEntry = path.join(dist, 'server', 'entry-server.js');
const { render } = await import(pathToFileURL(serverEntry).href);
const routes = prerenderedRoutes;

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function pageHtml(route) {
  const metadata = getPageMetadata(route);
  const canonical = canonicalUrl(route, siteUrl);
  const content = render(route);
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: site.name,
    url: siteUrl,
    description: site.description,
    telephone: site.contact.phone,
    email: site.contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: `${site.address.village}, ${site.address.policeStation}`,
      addressRegion: `${site.address.district}, ${site.address.state}`,
      postalCode: site.address.postalCode,
      addressCountry: 'IN',
    },
  };
  const schemaTag = `<script id="organization-schema" type="application/ld+json">${JSON.stringify(organizationSchema).replace(/</g, '\\u003c')}</script>`;
  const html = template
    .replace('<div id="root"></div>', `<div id="root">${content}</div>`)
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(metadata.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeHtml(metadata.description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${escapeHtml(canonical)}" />`)
    .replace(/<script id="organization-schema" type="application\/ld\+json">[\s\S]*?<\/script>/, schemaTag);
  return route === '/' ? html : html.replace(/<link id="hero-image-preload"[^>]*\/>/, '');
}

for (const route of routes) {
  const destination = route === '/'
    ? path.join(dist, 'index.html')
    : path.join(dist, route.slice(1), 'index.html');
  if (route !== '/') await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, pageHtml(route));
}

await writeFile(path.join(dist, '404.html'), pageHtml('/404'));
const sitemapEntries = routes.map((route) =>
  `  <url><loc>${escapeHtml(canonicalUrl(route, siteUrl))}</loc></url>`,
).join('\n');
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`,
);
await writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
);
console.log(`Prerendered ${routes.length} routes and generated sitemap.xml and robots.txt.`);
