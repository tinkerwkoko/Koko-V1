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
import { EducationRecognitionPage } from './pages/EducationRecognitionPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import { SmoothScroll } from './components/SmoothScroll';

function LegacyAboutRedirect() {
  const location = useLocation();
  if (location.hash === '#how-i-work') {
    return <Navigate to="/approach-skills#how-i-work" replace />;
  }
  return <Navigate to="/#about" replace />;
}

function RouteMetadata() {
  const location = useLocation();

  useEffect(() => {
    const metaByRoute: Record<string, { title: string; description: string }> = {
      '/': {
        title: "Kosiso's Archive | Technical Product/Project Manager",
        description:
          "Kosiso's Archive — Technical Product/Project Manager & Business Analyst turning complex problems into clear specifications, workflows, and working systems."
      },
      '/experience': {
        title: "Experience & Impact | Kosiso's Archive",
        description:
          "Verified professional appointments, cross-functional delivery mandates, and technical capabilities in product/project management and business analysis."
      },
      '/approach-skills': {
        title: "Approach & Skills | Kosiso's Archive",
        description:
          "A reference to how I approach complex problems, the disciplines I work across and the tools I use to take ideas from investigation to implementation."
      },
      '/projects': {
        title: "Catalogue of Selected Works | Kosiso's Archive",
        description:
          "Curated archive of products, operational investigations, technical specifications, and software builds from initial problem framing through execution."
      },
      '/projects/threadline': {
        title: "Threadline — Investigation Dossier | Kosiso's Archive",
        description:
          "Case study for Threadline, a B2B financial-crime investigation platform in active development for Nigerian commercial banks."
      },
      '/projects/acadhub': {
        title: "AcadHub — Academic Catalogue | Kosiso's Archive",
        description:
          "End-to-end product and full-stack engineering case study for AcadHub, a course-centred university learning platform."
      },
      '/projects/skillsift': {
        title: "SkillSift — Talent Directory | Kosiso's Archive",
        description:
          "Product specifications, entity-relationship schemas, multi-stage assessment workflows, and QA calibration for SkillSift."
      },
      '/education-recognition': {
        title: "Scholastic Record & Distinctions | Kosiso's Archive",
        description:
          "University transcript standing, professional certifications, specialised instruction, honours, and scholarly research."
      },
      '/contact': {
        title: "Correspondence | Kosiso's Archive",
        description:
          "Dispatch a note regarding technical product/project management, business systems analysis, or product consulting engagements."
      }
    };

    let meta = metaByRoute[location.pathname];
    if (!meta && location.pathname.startsWith('/projects/')) {
      const slug = location.pathname.replace('/projects/', '').replace(/-/g, ' ');
      const formattedSlug = slug
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      meta = {
        title: `${formattedSlug} — Dossier | Kosiso's Archive`,
        description: `Case study dossier for ${formattedSlug} in Kosiso's Archive.`
      };
    }

    const resolvedTitle = meta?.title || "Kosiso's Archive | Technical Product/Project Manager";
    const resolvedDescription =
      meta?.description ||
      "Kosiso's Archive — Technical Product/Project Manager & Business Analyst turning complex problems into working systems.";
    const canonicalUrl = `https://kosiso.site${location.pathname === '/' ? '' : location.pathname}`;

    document.title = resolvedTitle;

    const setMetaTag = (selector: string, content: string) => {
      const tag = document.querySelector<HTMLMetaElement>(selector);
      if (tag) tag.setAttribute('content', content);
    };

    setMetaTag('meta[name="description"]', resolvedDescription);
    setMetaTag('meta[property="og:title"]', resolvedTitle);
    setMetaTag('meta[property="og:description"]', resolvedDescription);
    setMetaTag('meta[property="og:url"]', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', resolvedTitle);
    setMetaTag('meta[name="twitter:description"]', resolvedDescription);
    setMetaTag('meta[name="twitter:url"]', canonicalUrl);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <RouteMetadata />
        <div className="min-h-screen flex flex-col paper-canvas text-[#4B3021]">
          <Navbar />
          <main className="flex-1 relative z-10">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/approach-skills" element={<ApproachSkillsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/threadline" element={<ThreadlineCaseStudyPage />} />
              <Route path="/projects/acadhub" element={<AcadHubCaseStudyPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/education-recognition" element={<EducationRecognitionPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/skills-tools" element={<Navigate to="/approach-skills" replace />} />
              <Route path="/about" element={<LegacyAboutRedirect />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </BrowserRouter>
  );
}
