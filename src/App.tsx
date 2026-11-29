import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AcadHubCaseStudyPage } from './pages/AcadHubCaseStudyPage';
import { ThreadlineCaseStudyPage } from './pages/ThreadlineCaseStudyPage';
import { ApproachSkillsPage } from './pages/ApproachSkillsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SmoothScroll } from './components/SmoothScroll';
import { getRouteMeta } from './data/routeMeta';

function LegacyAboutRedirect() {
  const location = useLocation();
  if (location.hash === '#how-i-work') {
    return <Navigate to="/approach-skills#how-i-work" replace />;
  }
  return <Navigate to="/#about" replace />;
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string | null) {
  const selector = `meta[${attrName}="${attrValue}"]`;
  const existing = document.head.querySelector<HTMLMetaElement>(selector);

  if (content === null) {
    if (existing) existing.remove();
    return;
  }

  if (existing) {
    existing.setAttribute('content', content);
    return;
  }

  const tag = document.createElement('meta');
  tag.setAttribute(attrName, attrValue);
  tag.setAttribute('content', content);
  document.head.appendChild(tag);
}

function RouteMetadata() {
  const location = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(location.pathname);

    document.title = meta.title;

    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag('name', 'robots', meta.robots);

    upsertMetaTag('property', 'og:type', meta.ogType);
    upsertMetaTag('property', 'og:url', meta.canonicalUrl);
    upsertMetaTag('property', 'og:title', meta.ogTitle);
    upsertMetaTag('property', 'og:description', meta.ogDescription);
    upsertMetaTag('property', 'og:image', meta.ogImage);
    upsertMetaTag('property', 'og:image:secure_url', meta.ogImage);
    upsertMetaTag('property', 'og:image:alt', meta.ogImageAlt);

    upsertMetaTag('name', 'twitter:url', meta.canonicalUrl);
    upsertMetaTag('name', 'twitter:title', meta.twitterTitle);
    upsertMetaTag('name', 'twitter:description', meta.twitterDescription);
    upsertMetaTag('name', 'twitter:image', meta.ogImage);
    upsertMetaTag('name', 'twitter:image:alt', meta.ogImageAlt);

    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (meta.canonicalUrl) {
      if (existingCanonical) {
        existingCanonical.href = meta.canonicalUrl;
      } else {
        const canonical = document.createElement('link');
        canonical.rel = 'canonical';
        canonical.href = meta.canonicalUrl;
        document.head.appendChild(canonical);
      }
    } else if (existingCanonical) {
      existingCanonical.remove();
    }

    const existingJsonLd = document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"]'
    );
    if (meta.jsonLd) {
      const serialized = JSON.stringify(meta.jsonLd);
      if (existingJsonLd) {
        existingJsonLd.textContent = serialized;
      } else {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = serialized;
        document.head.appendChild(script);
      }
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }
  }, [location.pathname]);

  return null;
}

export function AppShell() {
  return (
    <SmoothScroll>
      <RouteMetadata />
      <div className="min-h-screen flex flex-col paper-canvas text-[#4B3021]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#362015] focus:text-[#F6ECD8] focus:font-archive focus:text-xs focus:tracking-[0.08em] focus:shadow-lg focus:outline-2 focus:outline-[#762F32] focus:outline-offset-2"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 relative z-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/approach-skills" element={<ApproachSkillsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/threadline" element={<ThreadlineCaseStudyPage />} />
            <Route path="/projects/acadhub" element={<AcadHubCaseStudyPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/skills-tools" element={<Navigate to="/approach-skills" replace />} />
            <Route path="/about" element={<LegacyAboutRedirect />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
