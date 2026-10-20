import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { SkillsToolsPage } from './pages/SkillsToolsPage';
import { EducationRecognitionPage } from './pages/EducationRecognitionPage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import { SmoothScroll } from './components/SmoothScroll';

import { ThemeProvider } from './context/ThemeContext';

function RouteMetadata() {
  const location = useLocation();

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Kosi Amamchukwu | Product Management, Systems & Engineering',
      '/about': 'About | Kosi Amamchukwu',
      '/experience': 'Experience & Capabilities | Kosi Amamchukwu',
      '/projects': 'Projects & Case Studies | Kosi Amamchukwu',
      '/skills-tools': 'Skills & Tools | Kosi Amamchukwu',
      '/education-recognition': 'Education & Recognition | Kosi Amamchukwu',
      '/contact': 'Contact | Kosi Amamchukwu',
    };

    if (location.pathname.startsWith('/projects/')) {
      const slug = location.pathname.replace('/projects/', '').replace(/-/g, ' ');
      const formattedSlug = slug
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      document.title = `${formattedSlug} | Kosi Amamchukwu`;
    } else {
      document.title = titles[location.pathname] || 'Kosi Amamchukwu | Product Management, Systems & Engineering';
    }

    // Keep canonical link in sync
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
    <ThemeProvider>
      <BrowserRouter>
        <SmoothScroll>
          <RouteMetadata />
          <div className="min-h-screen flex flex-col bg-[#F8F2EF] dark:bg-[#0C0C0C] text-[#4A3540] dark:text-neutral-100 transition-colors duration-200">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                <Route path="/skills-tools" element={<SkillsToolsPage />} />
                <Route path="/education-recognition" element={<EducationRecognitionPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                {/* Catch-all redirects back to home */}
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </SmoothScroll>
      </BrowserRouter>
    </ThemeProvider>
  );
}
