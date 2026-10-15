import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { RoleRotator } from '../components/RoleRotator';
import { ProjectCard } from '../components/ProjectCard';
import { SkillsPreview } from '../components/SkillsPreview';
import { ResumeModal } from '../components/ResumeModal';
import { PullUpSection } from '../components/PullUpSection';
import { projectsData, featuredProjectSlugs } from '../data/projects';

export const HomePage: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  const featuredProjects = projectsData.filter((p) =>
    featuredProjectSlugs.includes(p.slug)
  );

  return (
    <>
      <div className="relative bg-black text-white overflow-hidden">
        {/* SECTION 1: CENTERED HERO */}
        <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 md:pt-28 md:pb-32 flex flex-col items-center justify-center text-center">
          <PullUpSection duration={850} distance={28} className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
            {/* Eyebrow - Systems Thinking · Product Management · Engineering */}
            <div className="text-[11px] sm:text-xs font-mono tracking-wider text-neutral-400 uppercase mb-4 sm:mb-6 max-w-full px-2 text-balance leading-relaxed">
              SYSTEMS THINKING · PRODUCT MANAGEMENT · ENGINEERING
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance leading-[1.2] sm:leading-[1.12] max-w-3xl px-1">
              I turn complex problems into systems and solutions that work.
            </h1>

            {/* Animated Role Rotator (Self-writing typewriter) */}
            <div className="mt-4 sm:mt-5 mb-2 sm:mb-3 flex items-center justify-center max-w-full px-2">
              <RoleRotator />
            </div>

            {/* Supporting Paragraph */}
            <p className="text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed max-w-2xl mt-3 sm:mt-4 px-2 text-balance">
              I work across business, users, and technology to understand how problems connect, design the right solutions, and help bring them to life. My work spans product strategy, business analysis, process design, and software development.
            </p>

            {/* Tactile alive buttons */}
            <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 text-sm font-medium text-black bg-white hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 rounded-md shadow-md cursor-pointer w-full sm:w-auto"
              >
                <span>Explore my work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 text-sm font-medium text-white bg-[#0D0D0D] border border-[#2B2B2B] hover:border-neutral-400 hover:bg-[#171717] active:scale-[0.98] transition-all duration-150 rounded-md cursor-pointer w-full sm:w-auto"
              >
                <FileText className="w-4 h-4 text-neutral-400" />
                <span>Download resume</span>
              </button>
            </div>

            {/* Specialism Line beneath actions */}
            <div className="pt-6 sm:pt-8 text-[10px] sm:text-xs font-mono tracking-wider text-neutral-500 uppercase px-2 text-balance">
              PRODUCT MANAGEMENT & SYSTEMS · SOFTWARE · AI & DATA
            </div>
          </PullUpSection>
        </section>

        {/* SECTION 2: SELECTED WORK - Animatic Pull-Up Reveal */}
        <section className="py-14 sm:py-20 border-t border-[#171717]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <PullUpSection duration={700} distance={32}>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    PORTFOLIO EVIDENCE
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1.5">
                    Selected work
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-xl leading-relaxed">
                    A selection of products, systems and software projects that show how I approach problems, make decisions and turn ideas into practical solutions.
                  </p>
                </div>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-300 hover:text-white transition-colors self-start sm:self-auto py-1"
                >
                  <span>See all projects</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </PullUpSection>

            {/* 4 Curated Projects Grid with Animatic Staggered Pull-Up */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {featuredProjects.map((project, idx) => (
                <PullUpSection
                  key={project.slug}
                  delay={idx * 110}
                  duration={750}
                  distance={40}
                  className="h-full"
                >
                  <ProjectCard project={project} />
                </PullUpSection>
              ))}
            </div>

            {/* Bottom link to all work */}
            <PullUpSection delay={150} duration={650} distance={20}>
              <div className="mt-8 sm:mt-12 text-center sm:text-right">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors group py-2"
                >
                  <span>See all projects</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </PullUpSection>
          </div>
        </section>

        {/* SECTION 3: SKILLS AND TOOLS PREVIEW */}
        <SkillsPreview />

        {/* SECTION 4: CONTACT & COLLABORATION INVITATION */}
        <section className="py-14 sm:py-20 border-t border-[#171717] bg-[#050505]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <PullUpSection duration={750} distance={36} className="max-w-2xl space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                START A CONVERSATION
              </div>
              <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
                Have a complex problem that needs structure?
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Whether you need product discovery, process redesign, or technical execution across business and engineering, I’m ready to contribute.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 text-sm font-medium text-black bg-white hover:bg-neutral-200 active:scale-[0.98] rounded-md transition-all cursor-pointer shadow-sm w-full sm:w-auto"
                >
                  <Mail className="w-4 h-4" />
                  <span>Get in touch</span>
                </Link>
                <a
                  href="mailto:kosiamamchukwu@gmail.com"
                  className="text-xs font-mono text-neutral-400 hover:text-white transition-colors py-2 text-center sm:text-left break-all"
                >
                  kosiamamchukwu@gmail.com
                </a>
              </div>
            </PullUpSection>
          </div>
        </section>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};
