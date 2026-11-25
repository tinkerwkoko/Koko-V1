import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { PullUpSection } from '../components/PullUpSection';
import { projectsData, featuredProjectSlugs } from '../data/projects';
import { experienceData } from '../data/experience';
import { RESUME_URL } from '../data/links';
import kosiPortrait from '../assets/images/kosi-portrait.png';
import heroBotanicalImg from '../assets/images/hero_botanical_engraving_1795602820705.jpg';

export const HomePage: React.FC = () => {
  const featuredProjects = featuredProjectSlugs
    .map((slug) => projectsData.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const experienceHighlights = experienceData.slice(0, 4);

  return (
    <div className="text-[#4B3021]">
      {/* 1. COMPACT EDITORIAL SPLIT HERO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <PullUpSection duration={700} distance={20}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="font-archive text-[11px] sm:text-xs tracking-[0.14em] uppercase text-[#76573C]">
                Kosiso Racheal Amamchukwu · Technical Product Manager &amp; Business Analyst
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] text-[#3A2316] leading-[1.09] text-balance">
                Turning complex problems into{' '}
                <span className="font-editorial italic font-normal text-[#762F32]">
                  systems
                </span>{' '}
                that work.
              </h1>

              <p className="font-editorial text-base sm:text-[17px] text-[#5B3E2B] leading-relaxed max-w-xl">
                A personal archive of product specifications, operational investigations, technical architecture, and software built at the intersection of business needs and engineering execution.
              </p>

              {/* Printed Controls */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link to="/projects" className="btn-letterpress">
                  <span>Explore Selected Work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  to="/contact"
                  className="font-editorial text-[15px] font-medium text-[#4B3021] archive-link"
                >
                  Correspondence
                </Link>

                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-archive text-xs tracking-[0.06em] text-[#6E5037] hover:text-[#762F32] transition-colors"
                  title="View or download official CV on Google Drive"
                >
                  <span>Curriculum Vitae</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Botanical Copperplate Engraving */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-none">
                <img
                  src={heroBotanicalImg}
                  alt="Nineteenth-century style botanical copperplate engraving of wild heritage roses"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[300px] sm:max-h-[340px] object-contain engraving-print select-none pointer-events-none"
                />

                {/* Subtle Circular Library Seal */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex flex-col items-center justify-center w-20 h-20 rounded-full border border-[#4B3021]/30 bg-[#EFE2C8]/55 absolute -bottom-1 right-2 rotate-[-8deg] select-none"
                >
                  <span className="font-archive text-[7.5px] uppercase tracking-[0.14em] text-[#6E5037]">
                    K.A. Archive
                  </span>
                  <span className="w-8 border-t border-[#4B3021]/25 my-0.5" />
                  <span className="font-archive text-[9px] text-[#4B3021] tabular-nums">
                    No. 01
                  </span>
                </div>
              </div>
            </div>
          </div>
        </PullUpSection>
      </section>

      {/* 2. SELECTED WORK — COMPACT ARCHIVAL CONTAINERS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <PullUpSection duration={650} distance={20}>
          <div className="flex items-center gap-4 mb-7 sm:mb-8">
            <h2 className="font-archive text-xs sm:text-[13px] tracking-[0.16em] uppercase text-[#4B3021] shrink-0">
              Selected Work
            </h2>
            <div className="flex-1 border-t border-[#4B3021]/25" aria-hidden="true" />
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 font-editorial italic text-sm text-[#4B3021] hover:text-[#762F32] transition-colors shrink-0"
            >
              <span>View all {projectsData.length} projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </PullUpSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {featuredProjects.map((project, idx) => (
            <PullUpSection
              key={project.slug}
              delay={idx * 60}
              duration={650}
              distance={22}
              className="h-full"
            >
              <ProjectCard project={project} index={idx} />
            </PullUpSection>
          ))}
        </div>
      </section>

      {/* 3. ABOUT PREVIEW — COMPACT EDITORIAL NOTE */}
      <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <PullUpSection duration={650} distance={20}>
          <div className="border-t border-[#4B3021]/22 pt-10 sm:pt-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Portrait Plate */}
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <figure className="space-y-2 text-center md:text-left">
                <div className="p-2 bg-[#F5EBD6] border border-[#4B3021]/28 shadow-[0_3px_12px_rgba(54,32,21,0.08)] inline-block">
                  <div className="w-44 h-52 sm:w-52 sm:h-60 overflow-hidden bg-[#DFCCA8] border border-[#4B3021]/20">
                    <img
                      src={kosiPortrait}
                      alt="Portrait of Kosiso Amamchukwu"
                      className="w-full h-full object-cover object-[center_20%] vintage-plate select-none"
                    />
                  </div>
                </div>
                <figcaption className="font-archive text-[10px] tracking-[0.1em] uppercase text-[#76573C]">
                  Plate I · Kosiso Amamchukwu
                </figcaption>
              </figure>
            </div>

            {/* Concise Verified Editorial Bio */}
            <div className="md:col-span-8 space-y-4">
              <div className="font-archive text-[11px] tracking-[0.14em] uppercase text-[#762F32]">
                Editorial Note · About
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-[#3A2316] leading-snug text-balance">
                Bridging business ambiguity, product design, and engineering execution.
              </h2>
              <div className="space-y-3 font-editorial text-[15px] sm:text-base text-[#543827] leading-relaxed">
                <p>
                  I am a Technical Product Manager and Business Analyst with hands-on experience in product definition, technical specifications, workflow design, engineering coordination, and quality assurance.
                </p>
                <p>
                  With a Computer Science academic background, I draw upon Python, SQL, and systems thinking to understand technical constraints, document clear requirements, and guide work from problem framing through verified delivery.
                </p>
              </div>
              <div className="pt-1 flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 font-editorial text-sm font-semibold text-[#3A2316] archive-link"
                >
                  <span>Read full perspective &amp; focus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/skills-tools"
                  className="font-archive text-xs tracking-[0.06em] text-[#6E5037] hover:text-[#762F32] transition-colors"
                >
                  Inspect Skills &amp; Tools →
                </Link>
              </div>
            </div>
          </div>
        </PullUpSection>
      </section>

      {/* 4. COMPACT EXPERIENCE ARCHIVE LEDGER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-14 sm:pb-20">
        <PullUpSection duration={650} distance={20}>
          <div className="border-t border-[#4B3021]/22 pt-10 sm:pt-12 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1">
                <div className="font-archive text-[11px] tracking-[0.14em] uppercase text-[#76573C]">
                  Chronological Register
                </div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#3A2316]">
                  Selected Experience
                </h2>
              </div>
              <Link
                to="/experience"
                className="inline-flex items-center gap-1.5 font-editorial italic text-sm text-[#4B3021] hover:text-[#762F32] transition-colors self-start sm:self-auto"
              >
                <span>Examine complete career record</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#4B3021]/18 border-y border-[#4B3021]/25">
              {experienceHighlights.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-3 font-archive text-xs text-[#76573C] tabular-nums">
                    {exp.period}
                  </div>
                  <div className="md:col-span-4">
                    <div className="font-display text-base sm:text-lg text-[#3A2316] leading-snug">
                      {exp.company}
                    </div>
                    <div className="font-editorial italic text-sm text-[#762F32]">
                      {exp.role}
                    </div>
                  </div>
                  <p className="md:col-span-5 font-editorial text-sm text-[#5A3D2B] leading-relaxed line-clamp-2">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </PullUpSection>
      </section>
    </div>
  );
};
