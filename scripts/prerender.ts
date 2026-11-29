import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SSR_ENTRY_PATH = path.resolve(ROOT_DIR, 'dist-ssr', 'entry-server.js');
const PUBLIC_SITEMAP_PATH = path.resolve(ROOT_DIR, 'public', 'sitemap.xml');

interface RouteMeta {
  title: string;
  description: string;
  canonicalUrl: string | null;
  ogType: 'website' | 'article';
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt: string;
  twitterTitle: string;
  twitterDescription: string;
  robots: string;
  isNotFound: boolean;
  jsonLd: Record<string, unknown> | null;
}

interface ServerBundle {
  renderRoute: (url: string) => { html: string; meta: RouteMeta };
  ALL_PRERENDER_ROUTES: string[];
  SITEMAP_ROUTES: string[];
  SITE_URL: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceMetaContent(
  template: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): string {
  const escaped = escapeHtml(content);
  const regex = new RegExp(
    `<meta\\b[^>]*${attrName}=["']${attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>`,
    'i'
  );
  const replacement = `<meta ${attrName}="${attrValue}" content="${escaped}" />`;
  if (regex.test(template)) {
    return template.replace(regex, replacement);
  }
  return template.replace('</head>', `    ${replacement}\n  </head>`);
}

function removeMetaTag(template: string, attrName: 'name' | 'property', attrValue: string): string {
  const regex = new RegExp(
    `\\s*<meta\\b[^>]*${attrName}=["']${attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>`,
    'i'
  );
  return template.replace(regex, '');
}

function injectHeadAndApp(template: string, appHtml: string, meta: RouteMeta): string {
  let doc = template;

  // Replace <title>
  doc = doc.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);

  // Primary meta tags
  doc = replaceMetaContent(doc, 'name', 'description', meta.description);
  doc = replaceMetaContent(doc, 'name', 'robots', meta.robots);

  // Canonical link (omitted on 404 pages per search engine best practices)
  const canonicalRegex = /\s*<link\b[^>]*rel=["']canonical["'][^>]*>/i;
  if (meta.canonicalUrl) {
    const canonicalTag = `\n    <link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}" />`;
    if (canonicalRegex.test(doc)) {
      doc = doc.replace(canonicalRegex, canonicalTag);
    } else {
      doc = doc.replace('</head>', `${canonicalTag}\n  </head>`);
    }
  } else {
    doc = doc.replace(canonicalRegex, '');
  }

  // Open Graph tags
  doc = replaceMetaContent(doc, 'property', 'og:type', meta.ogType);
  if (meta.canonicalUrl) {
    doc = replaceMetaContent(doc, 'property', 'og:url', meta.canonicalUrl);
  } else {
    doc = removeMetaTag(doc, 'property', 'og:url');
  }
  doc = replaceMetaContent(doc, 'property', 'og:title', meta.ogTitle);
  doc = replaceMetaContent(doc, 'property', 'og:description', meta.ogDescription);
  doc = replaceMetaContent(doc, 'property', 'og:image', meta.ogImage);
  doc = replaceMetaContent(doc, 'property', 'og:image:secure_url', meta.ogImage);
  doc = replaceMetaContent(doc, 'property', 'og:image:alt', meta.ogImageAlt);

  // Twitter / X tags
  if (meta.canonicalUrl) {
    doc = replaceMetaContent(doc, 'name', 'twitter:url', meta.canonicalUrl);
  } else {
    doc = removeMetaTag(doc, 'name', 'twitter:url');
  }
  doc = replaceMetaContent(doc, 'name', 'twitter:title', meta.twitterTitle);
  doc = replaceMetaContent(doc, 'name', 'twitter:description', meta.twitterDescription);
  doc = replaceMetaContent(doc, 'name', 'twitter:image', meta.ogImage);
  doc = replaceMetaContent(doc, 'name', 'twitter:image:alt', meta.ogImageAlt);

  // Structured data JSON-LD
  const jsonLdRegex = /\s*<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/i;
  if (meta.jsonLd) {
    const serialized = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
    const scriptTag = `\n    <script type="application/ld+json">${serialized}</script>`;
    if (jsonLdRegex.test(doc)) {
      doc = doc.replace(jsonLdRegex, scriptTag);
    } else {
      doc = doc.replace('</head>', `${scriptTag}\n  </head>`);
    }
  } else {
    doc = doc.replace(jsonLdRegex, '');
  }

  // Inject prerendered React markup inside #root
  if (!doc.includes('<div id="root"></div>')) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }

  return doc.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

function buildSitemapXml(siteUrl: string, routes: string[]): string {
  const urls = routes
    .map((route) => {
      const loc = route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`;
      return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function run() {
  const templatePath = path.resolve(DIST_DIR, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');
  const serverModule = (await import(pathToFileURL(SSR_ENTRY_PATH).href)) as ServerBundle;

  const { renderRoute, ALL_PRERENDER_ROUTES, SITEMAP_ROUTES, SITE_URL } = serverModule;

  // 1. Prerender all valid public routes
  for (const route of ALL_PRERENDER_ROUTES) {
    const { html, meta } = renderRoute(route);
    const fullHtml = injectHeadAndApp(template, html, meta);

    const outPath =
      route === '/'
        ? path.resolve(DIST_DIR, 'index.html')
        : path.resolve(DIST_DIR, route.replace(/^\/+/, ''), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, fullHtml, 'utf-8');
  }

  // 2. Prerender dedicated 404.html (served by Vercel and Express with HTTP 404)
  const notFoundRendered = renderRoute('/404');
  const notFoundHtml = injectHeadAndApp(template, notFoundRendered.html, notFoundRendered.meta);
  await fs.writeFile(path.resolve(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');

  // 3. Generate canonical sitemap.xml in both dist/ and public/
  const sitemapXml = buildSitemapXml(SITE_URL, SITEMAP_ROUTES);
  await fs.writeFile(path.resolve(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  await fs.writeFile(PUBLIC_SITEMAP_PATH, sitemapXml, 'utf-8');

  console.log(
    `[prerender] Generated ${ALL_PRERENDER_ROUTES.length} static routes, 404.html, and sitemap.xml (${SITEMAP_ROUTES.length} indexable URLs).`
  );
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
