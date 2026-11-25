import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AcadHubCaseStudyPage } from './pages/AcadHubCaseStudyPage';
import { ThreadlineCaseStudyPage } from './pages/ThreadlineCaseStudyPage';
import { SkillsToolsPage } from './pages/SkillsToolsPage';
import { EducationRecognitionPage } from './pages/EducationRecognitionPage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import { SmoothScroll } from './components/SmoothScroll';

function RouteMetadata() {
  const location = useLocation();

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': "Kosiso's Archive | Technical Product Management & Business Analysis",
      '/about': "About | Kosiso's Archive",
      '/experience': "Experience & Record | Kosiso's Archive",
      '/projects': "Selected Works & Archive | Kosiso's Archive",
      '/skills-tools': "Skills & Instruments | Kosiso's Archive",
      '/education-recognition': "Education & Credentials | Kosiso's Archive",
      '/contact': "Correspondence | Kosiso's Archive"
    };

    if (location.pathname === '/projects/threadline') {
      document.title = "Threadline — Investigation Dossier | Kosiso's Archive";
    } else if (location.pathname === '/projects/acadhub') {
      document.title = "AcadHub — Academic Catalogue | Kosiso's Archive";
    } else if (location.pathname.startsWith('/projects/')) {
      const slug = location.pathname.replace('/projects/', '').replace(/-/g, ' ');
      const formattedSlug = slug
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      document.title = `${formattedSlug} | Kosiso's Archive`;
    } else {
      document.title = titles[location.pathname] || "Kosiso's Archive | Kosiso Amamchukwu";
    }

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://kosiso.site${location.pathname === '/' ? '' : location.pathname}`;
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
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/threadline" element={<ThreadlineCaseStudyPage />} />
              <Route path="/projects/acadhub" element={<AcadHubCaseStudyPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/skills-tools" element={<SkillsToolsPage />} />
              <Route path="/education-recognition" element={<EducationRecognitionPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </BrowserRouter>
  );
}
