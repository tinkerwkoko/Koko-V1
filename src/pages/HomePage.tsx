import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Mail, Sparkles } from 'lucide-react';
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
      <div className="relative bg-[#F8F2EF] dark:bg-black text-[#4A3540] dark:text-white overflow-hidden transition-colors duration-200">
        {/* Subtle decorative background accents in light mode */}
        <div aria-hidden="true" className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-[#F1E7E6]/80 via-[#EADCE4]/30 to-transparent dark:hidden rounded-full blur-3xl pointer-events-none -z-10" />

        {/* SECTION 1: CENTERED HERO */}
        <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 md:pt-28 md:pb-32 flex flex-col items-center justify-center text-center">
          <PullUpSection duration={850} distance={28} className="w-full max-w-5xl lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
            {/* Eyebrow - Soft pill in light mode, clean unboxed mono text in dark mode */}
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F1E7E6] dark:bg-transparent border border-[#E4D0D9] dark:border-0 dark:p-0 text-[#6B5261] dark:text-neutral-400 text-[11px] sm:text-xs font-heading dark:font-mono font-medium tracking-wider uppercase mb-5 sm:mb-6 max-w-full text-balance shadow-xs dark:shadow-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9BFCC] dark:hidden shrink-0" />
              <span>Technical Product Manager · Business Analyst · Project Manager</span>
            </div>

            {/* Expressive Headline: Chewy display in light mode, clean font-bold in dark */}
            <h1 className="font-display tracking-wide text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-[#4A3540] dark:text-white dark:font-sans dark:font-bold dark:tracking-tight text-balance leading-[1.18] sm:leading-[1.12] max-w-3xl px-1">
              I turn complex problems into systems and solutions that work.
            </h1>

            {/* Animated Role Rotator */}
            <div className="mt-4 sm:mt-5 mb-2 sm:mb-3 flex items-center justify-center max-w-full px-2">
              <RoleRotator />
            </div>

            {/* Supporting Paragraph in Handlee friendly body */}
            <p className="font-body dark:font-sans text-base sm:text-lg md:text-xl text-[#6B5261] dark:text-neutral-300 leading-relaxed max-w-2xl mt-3 sm:mt-4 px-2 text-balance">
              Technical Product Manager and Business Analyst with hands-on experience in product definition, technical specifications, workflow design, engineering coordination, and quality assurance.
            </p>

            {/* Buttons: Pill in light mode, previous crisp button in dark mode */}
            <div className="pt-7 sm:pt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-3.5 text-sm font-heading dark:font-sans font-semibold text-[#38232F] bg-[#D9BFCC] hover:bg-[#CFB0C0] dark:text-black dark:bg-white dark:hover:bg-neutral-200 active:scale-[0.98] transition-all duration-150 rounded-full dark:rounded shadow-sm hover:shadow-md cursor-pointer w-full sm:w-auto"
              >
                <span>Explore my work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3.5 text-sm font-heading dark:font-sans font-medium text-[#4A3540] bg-[#FFFCFA] border border-[#E4D0D9] hover:bg-[#F5ECE9] hover:border-[#D9BFCC] dark:text-white dark:bg-[#0D0D0D] dark:border-[#2B2B2B] dark:hover:border-neutral-400 dark:hover:bg-[#171717] active:scale-[0.98] transition-all duration-150 rounded-full dark:rounded cursor-pointer w-full sm:w-auto shadow-xs dark:shadow-none"
              >
                <FileText className="w-4 h-4 text-[#85697A] dark:text-neutral-400" />
                <span>Download resume</span>
              </button>
            </div>

            {/* Specialism Line beneath actions */}
            <div className="pt-7 sm:pt-8 text-[11px] sm:text-xs font-heading dark:font-mono font-medium tracking-wider text-[#85697A] dark:text-neutral-500 uppercase px-2 text-balance">
              TECHNICAL PRODUCT MANAGEMENT · BUSINESS ANALYSIS · SOFTWARE ENGINEERING
            </div>
          </PullUpSection>
        </section>

        {/* SECTION 2: SELECTED WORK - Animatic Pull-Up Reveal */}
        <section className="py-14 sm:py-20 border-t border-[#E4D0D9] dark:border-[#171717]">
          <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <PullUpSection duration={700} distance={32}>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
                <div>
                  <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                    PORTFOLIO EVIDENCE
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1.5">
                    Selected work
                  </h2>
                  <p className="text-sm sm:text-base font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 mt-2 max-w-xl leading-relaxed">
                    A selection of products, systems and software projects that show how I approach problems, make decisions and turn ideas into practical solutions.
                  </p>
                </div>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading dark:font-sans font-semibold text-[#4A3540] hover:text-[#6B4B5C] dark:text-neutral-300 dark:hover:text-white transition-colors self-start sm:self-auto py-1"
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
                  className="inline-flex items-center gap-2 text-sm font-heading dark:font-sans font-semibold text-[#4A3540] hover:text-[#6B4B5C] dark:text-neutral-300 dark:hover:text-white transition-colors group py-2"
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
        <section className="py-14 sm:py-20 border-t border-[#E4D0D9] dark:border-[#171717] bg-[#F1E7E6]/60 dark:bg-[#050505] transition-colors duration-200">
          <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <PullUpSection duration={750} distance={36} className="max-w-2xl space-y-4">
              <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                START A CONVERSATION
              </div>
              <h2 className="text-xl sm:text-3xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white leading-snug">
                Have a complex problem that needs structure?
              </h2>
              <p className="text-sm sm:text-base font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                Whether you need product discovery, process redesign, or technical execution across business and engineering, I’m ready to contribute.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-3.5 text-sm font-heading dark:font-sans font-semibold text-[#38232F] bg-[#D9BFCC] hover:bg-[#CFB0C0] dark:text-black dark:bg-white dark:hover:bg-neutral-200 active:scale-[0.98] rounded-full dark:rounded transition-all cursor-pointer shadow-sm hover:shadow-md w-full sm:w-auto"
                >
                  <Mail className="w-4 h-4" />
                  <span>Get in touch</span>
                </Link>
              </div>
            </PullUpSection>
          </div>
        </section>
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};
