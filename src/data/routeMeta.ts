import { projectsData } from './projects';
import { GITHUB_URL, LINKEDIN_URL } from './links';

export const SITE_URL = 'https://kosiso.site';
export const SITE_NAME = "Kosiso's Archive";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png?v=2`;
export const OG_IMAGE_ALT =
  "Kosiso's Archive — Technical Product/Project Manager & Business Analyst · Turning complex problems into systems that work.";
export const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

/**
 * Primary indexable static routes.
 * Legacy redirect routes (/about, /skills-tools) and unmounted legacy pages
 * (/education-recognition) are intentionally excluded.
 */
export const INDEXABLE_STATIC_ROUTES = [
  '/',
  '/experience',
  '/approach-skills',
  '/projects',
  '/contact'
] as const;

/**
 * Smaller 2023 frontend component exercises that remain prerendered at HTTP 200
 * and accessible from the Projects Catalogue, but are intentionally excluded
 * from sitemap.xml so search crawl budget concentrates on substantive PM, BA,
 * product consulting, AI/data, and full-stack case studies.
 */
export const SITEMAP_EXCLUDED_PROJECT_SLUGS = new Set<string>([
  'habit-tracker-pwa',
  'invoice-manager',
  'todo-app',
  'advice-generator'
]);

/**
 * All valid public routes to prerender into static HTML files at build time.
 * Derived directly from projectsData so every live project route has a matching
 * prerendered HTML document and unknown slugs return true HTTP 404.
 */
export const ALL_PRERENDER_ROUTES: string[] = [
  ...INDEXABLE_STATIC_ROUTES,
  ...projectsData.map((project) => `/projects/${project.slug}`)
];

/**
 * Canonical URLs included in sitemap.xml (root with trailing slash,
 * inner routes without trailing slash — matching Vercel trailingSlash: false).
 */
export const SITEMAP_ROUTES: string[] = [
  ...INDEXABLE_STATIC_ROUTES,
  ...projectsData
    .filter((project) => !SITEMAP_EXCLUDED_PROJECT_SLUGS.has(project.slug))
    .map((project) => `/projects/${project.slug}`)
];

export interface RouteMeta {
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

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function buildCanonicalUrl(pathname: string): string {
  const normalized = normalizePathname(pathname);
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

function getPersonNode() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'Kosiso Amamchukwu',
    url: `${SITE_URL}/`,
    jobTitle: 'Technical Product/Project Manager & Business Analyst',
    description:
      'Turning complex problems into systems that work across technical product and project management, business analysis, workflow design, and software engineering.',
    sameAs: [LINKEDIN_URL, GITHUB_URL]
  };
}

function getWebsiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description:
      'Archival portfolio of Kosiso Amamchukwu — Technical Product/Project Manager & Business Analyst.',
    image: OG_IMAGE_URL,
    publisher: {
      '@id': `${SITE_URL}/#person`
    }
  };
}

function getBreadcrumbList(items: Array<{ name: string; url: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}

const STATIC_ROUTE_META: Record<
  string,
  {
    title: string;
    description: string;
    ogTitle?: string;
    ogDescription?: string;
    twitterTitle?: string;
    twitterDescription?: string;
    ogType?: 'website' | 'article';
  }
> = {
  '/': {
    title: "Kosiso's Archive | Technical Product/Project Manager",
    description:
      "Kosiso's Archive — Technical Product/Project Manager & Business Analyst turning complex problems into clear specifications, workflows, and working systems.",
    ogTitle: "Kosiso's Archive | Technical Product/Project Manager & Business Analyst",
    ogDescription:
      'An archival portfolio of product specifications, operational investigations, technical architecture, and software systems built at the intersection of business and engineering.',
    twitterTitle: "Kosiso's Archive | Technical Product/Project Manager & Business Analyst",
    twitterDescription:
      'An archival portfolio of product specifications, operational investigations, technical architecture, and software systems.'
  },
  '/experience': {
    title: "Experience & Impact | Kosiso's Archive",
    description:
      'Verified professional appointments, cross-functional delivery mandates, and technical capabilities in product/project management and business analysis.'
  },
  '/approach-skills': {
    title: "Approach & Skills | Kosiso's Archive",
    description:
      'A reference to how I approach complex problems, the disciplines I work across and the tools I use to take ideas from investigation to implementation.'
  },
  '/projects': {
    title: "Catalogue of Selected Works | Kosiso's Archive",
    description:
      'Curated archive of products, operational investigations, technical specifications, and software builds from initial problem framing through execution.'
  },
  '/contact': {
    title: "Correspondence | Kosiso's Archive",
    description:
      'Dispatch a note regarding technical product/project management, business systems analysis, or product consulting engagements.'
  }
};

const FEATURED_PROJECT_META_OVERRIDES: Record<
  string,
  { title: string; description: string }
> = {
  threadline: {
    title: "Threadline — Investigation Dossier | Kosiso's Archive",
    description:
      'Case study for Threadline, a B2B financial-crime investigation platform in active development for Nigerian commercial banks.'
  },
  acadhub: {
    title: "AcadHub — Academic Catalogue | Kosiso's Archive",
    description:
      'End-to-end product and full-stack engineering case study for AcadHub, a course-centred university learning platform.'
  },
  skillsift: {
    title: "SkillSift — Talent Directory | Kosiso's Archive",
    description:
      'Product specifications, entity-relationship schemas, multi-stage assessment workflows, and QA calibration for SkillSift.'
  }
};

function resolvePublicImageUrl(coverImage?: string): string | undefined {
  if (!coverImage) return undefined;
  if (coverImage.startsWith('http://') || coverImage.startsWith('https://')) {
    return coverImage;
  }
  if (coverImage.startsWith('/')) {
    return `${SITE_URL}${coverImage}`;
  }
  return undefined;
}

export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = normalizePathname(pathname);

  // 1. Static primary routes
  if (normalized in STATIC_ROUTE_META) {
    const entry = STATIC_ROUTE_META[normalized];
    const canonicalUrl = buildCanonicalUrl(normalized);
    let jsonLd: Record<string, unknown>;

    if (normalized === '/') {
      jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          getPersonNode(),
          getWebsiteNode(),
          {
            '@type': 'WebPage',
            '@id': `${SITE_URL}/#webpage`,
            url: `${SITE_URL}/`,
            name: entry.title,
            description: entry.description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#person` }
          }
        ]
      };
    } else if (normalized === '/projects') {
      jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: entry.title,
            description: entry.description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            author: { '@id': `${SITE_URL}/#person` },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: projectsData.length,
              itemListElement: projectsData.map((project, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: project.title,
                url: `${SITE_URL}/projects/${project.slug}`
              }))
            }
          },
          getBreadcrumbList([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Projects', url: canonicalUrl }
          ])
        ]
      };
    } else if (normalized === '/experience') {
      jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfilePage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: entry.title,
            description: entry.description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            mainEntity: { '@id': `${SITE_URL}/#person` }
          },
          getBreadcrumbList([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Experience', url: canonicalUrl }
          ])
        ]
      };
    } else if (normalized === '/contact') {
      jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ContactPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: entry.title,
            description: entry.description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            mainEntity: { '@id': `${SITE_URL}/#person` }
          },
          getBreadcrumbList([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Correspondence', url: canonicalUrl }
          ])
        ]
      };
    } else {
      jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: entry.title,
            description: entry.description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#person` }
          },
          getBreadcrumbList([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Approach & Skills', url: canonicalUrl }
          ])
        ]
      };
    }

    return {
      title: entry.title,
      description: entry.description,
      canonicalUrl,
      ogType: entry.ogType ?? 'website',
      ogTitle: entry.ogTitle ?? entry.title,
      ogDescription: entry.ogDescription ?? entry.description,
      ogImage: OG_IMAGE_URL,
      ogImageAlt: OG_IMAGE_ALT,
      twitterTitle: entry.twitterTitle ?? entry.title,
      twitterDescription: entry.twitterDescription ?? entry.description,
      robots: DEFAULT_ROBOTS,
      isNotFound: false,
      jsonLd
    };
  }

  // 2. Valid project routes (/projects/:slug)
  if (normalized.startsWith('/projects/')) {
    const slug = normalized.slice('/projects/'.length);
    const project = projectsData.find((p) => p.slug === slug);

    if (project) {
      const override = FEATURED_PROJECT_META_OVERRIDES[project.slug];
      const title = override?.title ?? `${project.title} — Dossier | Kosiso's Archive`;
      const description = override?.description ?? project.summary;
      const canonicalUrl = buildCanonicalUrl(normalized);
      const projectImage = resolvePublicImageUrl(project.coverImage);

      const creativeWork: Record<string, unknown> = {
        '@type': 'CreativeWork',
        '@id': `${canonicalUrl}#case-study`,
        name: project.title,
        headline: project.title,
        description,
        url: canonicalUrl,
        genre: project.category,
        keywords: project.categories.join(', '),
        author: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl
        }
      };

      if (projectImage) {
        creativeWork.image = projectImage;
      }

      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        ogTitle: title,
        ogDescription: description,
        ogImage: OG_IMAGE_URL,
        ogImageAlt: `${project.title} — Case study in Kosiso's Archive`,
        twitterTitle: title,
        twitterDescription: description,
        robots: DEFAULT_ROBOTS,
        isNotFound: false,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            creativeWork,
            getBreadcrumbList([
              { name: 'Home', url: `${SITE_URL}/` },
              { name: 'Projects', url: `${SITE_URL}/projects` },
              { name: project.title, url: canonicalUrl }
            ])
          ]
        }
      };
    }
  }

  // 3. Unknown / nonexistent routes -> 404 metadata (noindex, no canonical)
  const notFoundTitle = "Page Not Found | Kosiso's Archive";
  const notFoundDescription =
    "The requested page or case study could not be found in Kosiso's Archive.";

  return {
    title: notFoundTitle,
    description: notFoundDescription,
    canonicalUrl: null,
    ogType: 'website',
    ogTitle: notFoundTitle,
    ogDescription: notFoundDescription,
    ogImage: OG_IMAGE_URL,
    ogImageAlt: OG_IMAGE_ALT,
    twitterTitle: notFoundTitle,
    twitterDescription: notFoundDescription,
    robots: 'noindex, follow',
    isNotFound: true,
    jsonLd: null
  };
}
