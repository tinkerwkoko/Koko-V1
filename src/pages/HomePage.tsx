import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, Mail } from 'lucide-react';
import { RoleRotator } from '../components/RoleRotator';
import { ProjectCard } from '../components/ProjectCard';
import { SkillsPreview } from '../components/SkillsPreview';
import { ResumeModal } from '../components/ResumeModal';
import { PullUpSection } from '../components/PullUpSection';
import { projectsData, featuredProjectSlugs } from '../data/projects';
import kosiPortrait from '../assets/images/kosi-portrait.png';

export const HomePage: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  const featuredProjects = projectsData.filter((p) =>
    featuredProjectSlugs.includes(p.slug)
  );

  return (
    <>
      <div className="relative bg-[#F8F2EF] dark:bg-[#0C0C0C] text-[#4A3540] dark:text-neutral-100 overflow-hidden transition-colors duration-200">
        
        {/* SECTION 1: EXPANSIVE HERO */}
        <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 md:pt-28 md:pb-32 flex flex-col items-center justify-center text-center">
          <PullUpSection duration={850} distance={28} className="w-full max-w-5xl lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
            
            {/* Eyebrow - Clean unboxed text with subtle typographic separators */}
            <div className="text-xs sm:text-sm font-heading dark:font-mono font-medium tracking-wider uppercase text-[#85697A] dark:text-neutral-400 mb-5 sm:mb-6 select-none">
              Technical Product Manager · Business Analyst · Project Manager
            </div>

            {/* Expressive Headline - Spread out across 2 to 3 lines on tablet/desktop */}
            <h1 className="font-heading dark:font-sans font-bold tracking-tight text-3xl sm:text-5xl md:text-6xl lg:text-[68px] text-[#4A3540] dark:text-white leading-[1.15] sm:leading-[1.10] max-w-5xl px-2 text-balance">
              I turn complex problems into systems and solutions that work.
            </h1>

            {/* Animated Role Rotator */}
            <div className="mt-5 sm:mt-6 mb-3 sm:mb-4 flex items-center justify-center max-w-full px-2">
              <RoleRotator />
            </div>

            {/* Supporting Paragraph - Generous width to eliminate empty feel */}
            <p className="font-heading dark:font-sans text-base sm:text-lg md:text-xl text-[#6B5261] dark:text-neutral-300 leading-relaxed max-w-3xl mt-2 sm:mt-3 px-2 text-balance">
              Technical Product Manager and Business Analyst with hands-on experience in product definition, technical specifications, workflow design, engineering coordination, and quality assurance.
            </p>

            {/* Buttons: Crisp solid actions without glassmorphism */}
            <div className="pt-8 sm:pt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-heading dark:font-sans font-semibold text-[#38232F] bg-[#D9BFCC] hover:bg-[#CFB0C0] dark:text-black dark:bg-white dark:hover:bg-neutral-200 active:scale-[0.98] transition-all rounded-md shadow-xs cursor-pointer w-full sm:w-auto"
              >
                <span>Explore my work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-heading dark:font-sans font-semibold text-[#4A3540] bg-[#FFFCFA] border border-[#E4D0D9] hover:bg-[#F5ECE9] hover:border-[#D9BFCC] dark:text-white dark:bg-[#141414] dark:border-[#262626] dark:hover:bg-[#1C1C1C] dark:hover:border-neutral-500 active:scale-[0.98] transition-all rounded-md cursor-pointer w-full sm:w-auto shadow-xs"
              >
                <ArrowDown className="w-4 h-4 text-[#85697A] dark:text-neutral-400" />
                <span>Download resume</span>
              </button>
            </div>

            {/* Specialism Discipline Strip */}
            <div className="pt-8 sm:pt-10 text-[11px] sm:text-xs font-heading dark:font-mono font-medium tracking-wider text-[#85697A] dark:text-neutral-500 uppercase px-2 text-balance select-none">
              TECHNICAL PRODUCT MANAGEMENT · BUSINESS ANALYSIS · SOFTWARE ENGINEERING
            </div>
          </PullUpSection>
        </section>

        {/* SECTION 2: ABOUT SECTION (POSITIONED DIRECTLY ABOVE SELECTED WORK) */}
        <section id="about" className="py-14 sm:py-20 border-t border-[#E4D0D9] dark:border-[#1F1F1F]">
          <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <PullUpSection duration={750} distance={32}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Left Column: Narrative & Philosophy */}
                <div className="md:col-span-7 space-y-4">
                  <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                    PHILOSOPHY & PERSPECTIVE
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                    How I think about problems.
                  </h2>
                  <div className="space-y-3.5 text-sm sm:text-base font-heading dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                    <p>
                      I am a Technical Product Manager and Business Analyst with hands-on experience in product definition, technical specifications, workflow design, engineering coordination, and quality assurance.
                    </p>
                    <p>
                      My work sits directly between business needs, product design, and engineering implementation. I am comfortable working through how a product should behave, documenting its requirements, defining system constraints, breaking work into engineering tasks, reviewing implementations against specifications, and coordinating the resolution of gaps.
                    </p>
                    <p>
                      With a Computer Science academic background, I draw upon Python, SQL, and engineering principles to understand technical constraints without claiming to personally implement systems that were built by engineering squads. I move between understanding the business need, defining what must change, and translating the solution into clear, executable engineering direction.
                    </p>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="/experience"
                      className="inline-flex items-center gap-1.5 text-sm font-heading dark:font-sans font-semibold text-[#4A3540] hover:text-[#6B4B5C] dark:text-white dark:hover:text-neutral-300 underline underline-offset-4 transition-colors"
                    >
                      <span>Explore full experience & capabilities →</span>
                    </Link>
                  </div>
                </div>

                {/* Right Column: Clean Circle Portrait Frame (Beside text on right) */}
                <div className="md:col-span-5 flex flex-col items-center justify-center">
                  <div className="relative">
                    {/* Clean circular portrait frame: no K monogram, no glow */}
                    <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full border-2 border-[#E4D0D9] dark:border-[#2E2E2E] bg-[#FFFCFA] dark:bg-[#141414] overflow-hidden shadow-sm dark:shadow-none p-1 sm:p-1.5">
                      <div className="w-full h-full rounded-full overflow-hidden bg-[#F1E7E6] dark:bg-[#1C1C1C]">
                        <img
                          src={kosiPortrait}
                          alt="Kosi Amamchukwu"
                          className="w-full h-full object-cover object-[center_20%] select-none pointer-events-none"
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Subtle caption */}
                  <div className="mt-3.5 text-center">
                    <div className="text-xs sm:text-sm font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                      Kosi Amamchukwu
                    </div>
                    <div className="text-[11px] sm:text-xs font-mono text-[#85697A] dark:text-neutral-400 mt-0.5">
                      Lagos, Nigeria · Available for Global Roles
                    </div>
                  </div>
                </div>

              </div>
            </PullUpSection>
          </div>
        </section>

        {/* SECTION 3: SELECTED PROJECTS */}
        <section className="py-14 sm:py-20 border-t border-[#E4D0D9] dark:border-[#1F1F1F]">
          <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <PullUpSection duration={700} distance={32}>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                    Selected projects
                  </h2>
                  <p className="text-xs sm:text-sm font-heading dark:font-sans text-[#85697A] dark:text-neutral-400 mt-1">
                    Work explored in detail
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

            {/* 4 Curated Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {featuredProjects.map((project, idx) => (
                <PullUpSection
                  key={project.slug}
                  delay={idx * 100}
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

        {/* SECTION 4: SKILLS AND TOOLS PREVIEW */}
        <SkillsPreview />

        {/* SECTION 5: CONTACT INVITATION */}
        <section className="py-14 sm:py-20 border-t border-[#E4D0D9] dark:border-[#1F1F1F] bg-[#F1E7E6]/60 dark:bg-[#101010] transition-colors duration-200">
          <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <PullUpSection duration={750} distance={36} className="max-w-2xl space-y-4">
              <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                START A CONVERSATION
              </div>
              <h2 className="text-xl sm:text-3xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white leading-snug">
                Have a complex problem that needs structure?
              </h2>
              <p className="text-sm sm:text-base font-heading dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                Whether you need product discovery, process redesign, or technical execution across business and engineering, I’m ready to contribute.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-heading dark:font-sans font-semibold text-[#38232F] bg-[#D9BFCC] hover:bg-[#CFB0C0] dark:text-black dark:bg-white dark:hover:bg-neutral-200 active:scale-[0.98] rounded-md transition-all cursor-pointer shadow-xs w-full sm:w-auto"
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
