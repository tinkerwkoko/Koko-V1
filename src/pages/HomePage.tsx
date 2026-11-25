import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { PullUpSection } from '../components/PullUpSection';
import {
  OrnamentalDivider,
  CornerFlourishes,
  ScallopedLabelButton
} from '../components/VintageOrnaments';
import { projectsData, featuredProjectSlugs } from '../data/projects';
import { experienceData } from '../data/experience';
import { RESUME_URL } from '../data/links';

export const HomePage: React.FC = () => {
  const featuredProjects = featuredProjectSlugs
    .map((slug) => projectsData.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const experienceHighlights = experienceData.slice(0, 4);

  return (
    <div className="text-[#4B3021]">
      {/* 1. ARCHIVAL TITLE-PAGE HERO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pt-16 sm:pb-14">
        <PullUpSection duration={700} distance={20}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Title Column */}
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 font-archive text-[11px] sm:text-xs tracking-[0.11em] uppercase text-[#6C4D35]">
                <span aria-hidden="true" className="text-[#762F32]">§</span>
                <span>Technical Product/Project Manager &amp; Business Analyst</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] text-[#362015] leading-[1.07] text-balance">
                Turning complex problems into{' '}
                <span className="font-editorial italic font-normal text-[#762F32]">
                  systems
                </span>{' '}
                that work.
              </h1>

              <p className="font-editorial text-base sm:text-[17.5px] text-[#4B3021] leading-relaxed max-w-2xl">
                A curated archival ledger of product specifications, operational investigations, technical architecture, and software built at the meeting point of business intent and engineering execution.
              </p>

              {/* Vintage Stationery Primary & Secondary Controls */}
              <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-4">
                <ScallopedLabelButton to="/projects">
                  <span>Examine Selected Work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </ScallopedLabelButton>

                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-ink"
                  title="Peruse or download official Curriculum Vitae on Google Drive"
                >
                  <span>Curriculum Vitae</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Archival Volume Index Card (No flower, no portrait) */}
            <div className="lg:col-span-4 relative">
              <div className="relative paper-directory p-6 space-y-4">
                <CornerFlourishes className="text-[#4B3021]/30" />

                <div className="flex items-center justify-between border-b border-dotted border-[#4B3021]/30 pb-2.5">
                  <span className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#762F32]">
                    Archive Register
                  </span>
                  <span className="font-archive text-[10px] tracking-[0.1em] text-[#6C4D35]">
                    Vol. 01
                  </span>
                </div>

                <dl className="space-y-3 text-sm">
                  <div className="space-y-0.5">
                    <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
                      Practice
                    </dt>
                    <dd className="font-editorial font-medium text-[#362015] leading-snug">
                      Technical Product/Project Management, Business Analysis &amp; Systems
                    </dd>
                  </div>

                  <div className="pt-2.5 border-t border-dotted border-[#4B3021]/24 flex items-baseline justify-between gap-4">
                    <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
                      Catalogued Works
                    </dt>
                    <dd className="font-display text-base text-[#362015] tabular-nums">
                      {projectsData.length} Dossiers
                    </dd>
                  </div>

                  <div className="pt-2.5 border-t border-dotted border-[#4B3021]/24 flex items-baseline justify-between gap-4">
                    <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
                      Availability
                    </dt>
                    <dd className="font-editorial italic text-[13.5px] text-[#5E5B40]">
                      Lagos · Worldwide
                    </dd>
                  </div>
                </dl>

                {/* Double-Ring Archival Library Seal */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex flex-col items-center justify-center w-[76px] h-[76px] rounded-full border border-[#4B3021]/40 bg-[#EFE1C6]/85 shadow-[inset_0_0_0_3px_rgba(239,225,198,0.88),inset_0_0_0_4px_rgba(75,48,33,0.28)] absolute -bottom-5 -right-3 rotate-[-8deg] select-none"
                >
                  <span className="font-archive text-[7px] uppercase tracking-[0.12em] text-[#6C4D35]">
                    K.A. Archive
                  </span>
                  <span className="text-[#762F32] text-[8.5px] leading-none my-0.5">✦</span>
                  <span className="font-archive text-[9px] text-[#362015] tabular-nums">
                    No. 01
                  </span>
                </div>
              </div>
            </div>
          </div>
        </PullUpSection>
      </section>

      {/* Ornamental Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <OrnamentalDivider variant="fleuron" />
      </div>

      {/* 2. ABOUT ME — PREFATORY NOTE (BEFORE SELECTED WORK, NO PORTRAIT) */}
      <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <PullUpSection duration={650} distance={20}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Editorial Folio Heading */}
            <div className="lg:col-span-5 space-y-3">
              <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#762F32]">
                Folio I · Prefatory Note
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-[#362015] leading-snug text-balance">
                Bridging business ambiguity, product design, and engineering execution.
              </h2>
              <p className="font-editorial italic text-sm text-[#6C4D35] leading-relaxed">
                On method, technical rigour, and bringing orderly systems out of complex operational mandates.
              </p>
            </div>

            {/* Right Printed Prose with Drop Cap */}
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-3.5 font-editorial text-[15px] sm:text-base text-[#4B3021] leading-relaxed">
                <p className="editorial-dropcap">
                  I am a Technical Product/Project Manager and Business Analyst with hands-on experience in product definition, technical specifications, workflow design, delivery coordination, and quality assurance.
                </p>
                <p>
                  With a Computer Science academic foundation, I draw upon Python, SQL, and systems thinking to weigh technical constraints, draft unambiguous requirements, and shepherd initiatives from initial problem framing through verified release.
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link to="/about" className="btn-outline-ink">
                  <span>Peruse Full Discourse</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/skills-tools"
                  className="font-editorial italic text-sm text-[#5E412D] archive-link"
                >
                  Consult Skills &amp; Instruments →
                </Link>
              </div>
            </div>
          </div>
        </PullUpSection>
      </section>

      {/* Ornamental Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <OrnamentalDivider variant="double" />
      </div>

      {/* 3. SELECTED WORK — ARCHIVAL PAPER OBJECTS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <PullUpSection duration={650} distance={20}>
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <div>
              <span className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#6C4D35] block">
                Folio II · Curated Dossiers
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-[#362015] mt-0.5">
                Selected Work
              </h2>
            </div>

            <Link
              to="/projects"
              className="btn-outline-ink text-xs sm:text-sm"
            >
              <span>Inspect Complete Catalogue ({projectsData.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </PullUpSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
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

      {/* Ornamental Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <OrnamentalDivider variant="fleuron" />
      </div>

      {/* 4. CHRONICLE OF SERVICE (EXPERIENCE REGISTER) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pb-20">
        <PullUpSection duration={650} distance={20}>
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#6C4D35]">
                  Folio III · Chronicle of Service
                </div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#362015] mt-0.5">
                  Selected Experience
                </h2>
              </div>
              <Link
                to="/experience"
                className="btn-outline-ink self-start sm:self-auto"
              >
                <span>Examine Complete Chronicle</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="paper-catalogue p-5 sm:p-7 divide-y divide-dotted divide-[#4B3021]/28">
              {experienceHighlights.map((exp, idx) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-3 flex items-baseline gap-2 font-archive text-xs text-[#6C4D35] tabular-nums">
                    <span className="text-[#762F32]">0{idx + 1}.</span>
                    <span>{exp.period}</span>
                  </div>
                  <div className="md:col-span-4">
                    <div className="font-display text-base sm:text-lg text-[#362015] leading-snug">
                      {exp.company}
                    </div>
                    <div className="font-editorial italic text-sm text-[#762F32]">
                      {exp.role}
                    </div>
                  </div>
                  <p className="md:col-span-5 font-editorial text-sm text-[#4B3021] leading-relaxed line-clamp-2">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Quiet Printed Page Colophon Marker */}
            <div className="flex items-center justify-center pt-2 font-archive text-[10.5px] tracking-[0.14em] text-[#76573C] select-none">
              — p. 01 · Kosiso’s Archive —
            </div>
          </div>
        </PullUpSection>
      </section>
    </div>
  );
};
