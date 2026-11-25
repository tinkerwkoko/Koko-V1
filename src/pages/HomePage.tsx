import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { PullUpSection } from '../components/PullUpSection';
import {
  OrnamentalDivider,
  BotanicalSprig,
  PhotoCornerMounts,
  ScallopedLabelButton
} from '../components/VintageOrnaments';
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
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pt-14 sm:pb-14">
        <PullUpSection duration={700} distance={20}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 font-archive text-[11px] sm:text-xs tracking-[0.1em] text-[#6C4D35]">
                <BotanicalSprig className="w-4 h-4" />
                <span>Kosiso Racheal Amamchukwu · Technical Product Manager &amp; Business Analyst</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] text-[#362015] leading-[1.08] text-balance">
                Turning complex problems into{' '}
                <span className="font-editorial italic font-normal text-[#762F32]">
                  systems
                </span>{' '}
                that work.
              </h1>

              <p className="font-editorial text-base sm:text-[17px] text-[#4B3021] leading-relaxed max-w-xl">
                A personal archive of product specifications, operational investigations, technical architecture, and software built at the intersection of business needs and engineering execution.
              </p>

              {/* Distinctive Vintage Stationery Controls */}
              <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-4">
                <ScallopedLabelButton to="/projects">
                  <span>Explore Selected Work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </ScallopedLabelButton>

                <Link to="/contact" className="btn-outline-ink">
                  <span>Correspondence</span>
                </Link>

                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-editorial italic text-[14.5px] text-[#5E412D] archive-link"
                  title="View or download official CV on Google Drive"
                >
                  <span>Curriculum Vitae</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Botanical Copperplate Engraving */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-none">
                <img
                  src={heroBotanicalImg}
                  alt="Nineteenth-century style botanical copperplate engraving of wild heritage roses"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[300px] sm:max-h-[345px] object-contain engraving-print select-none pointer-events-none"
                />

                {/* Authentic Double-Ring Circular Archival Library Seal */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex flex-col items-center justify-center w-[86px] h-[86px] rounded-full border border-[#4B3021]/40 bg-[#EFE1C6]/75 shadow-[inset_0_0_0_3px_rgba(239,225,198,0.85),inset_0_0_0_4px_rgba(75,48,33,0.28)] absolute -bottom-1 right-2 rotate-[-8deg] select-none"
                >
                  <span className="font-archive text-[7.5px] uppercase tracking-[0.13em] text-[#6C4D35]">
                    K.A. Archive
                  </span>
                  <span className="text-[#762F32] text-[9px] leading-none my-0.5">✦</span>
                  <span className="font-archive text-[9.5px] text-[#362015] tabular-nums">
                    No. 01
                  </span>
                </div>
              </div>
            </div>
          </div>
        </PullUpSection>
      </section>

      {/* Ornamental Botanical Section Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <OrnamentalDivider variant="floral" />
      </div>

      {/* 2. SELECTED WORK — ARCHIVAL PAPER OBJECTS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <PullUpSection duration={650} distance={20}>
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <div className="flex items-center gap-2.5">
              <BotanicalSprig className="w-5 h-5" />
              <div>
                <span className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#6C4D35] block">
                  Folio I · Curated Dossiers
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-[#362015]">
                  Selected Work
                </h2>
              </div>
            </div>

            <Link
              to="/projects"
              className="btn-outline-ink text-xs sm:text-sm"
            >
              <span>View all {projectsData.length} works</span>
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

      {/* Ornamental Fleuron Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <OrnamentalDivider variant="fleuron" />
      </div>

      {/* 3. ABOUT PREVIEW — PRINTED EDITORIAL NOTE */}
      <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <PullUpSection duration={650} distance={20}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Mounted Vintage Portrait Plate */}
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <figure className="space-y-2.5 text-center md:text-left">
                <div className="relative p-2.5 paper-directory inline-block">
                  <PhotoCornerMounts />
                  <div className="w-44 h-52 sm:w-52 sm:h-60 overflow-hidden rounded-[4px] bg-[#DFCCA8] border border-[#4B3021]/24">
                    <img
                      src={kosiPortrait}
                      alt="Portrait of Kosiso Amamchukwu"
                      className="w-full h-full object-cover object-[center_20%] vintage-plate select-none"
                    />
                  </div>
                </div>
                <figcaption className="font-archive text-[10.5px] tracking-[0.09em] text-[#6C4D35]">
                  Plate I · Kosiso Amamchukwu
                </figcaption>
              </figure>
            </div>

            {/* Verified Editorial Bio with Drop Cap */}
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-2 font-archive text-[11px] tracking-[0.12em] uppercase text-[#762F32]">
                <span>Folio II · Editorial Note</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-[#362015] leading-snug text-balance">
                Bridging business ambiguity, product design, and engineering execution.
              </h2>
              <div className="space-y-3 font-editorial text-[15px] sm:text-base text-[#4B3021] leading-relaxed">
                <p className="editorial-dropcap">
                  I am a Technical Product Manager and Business Analyst with hands-on experience in product definition, technical specifications, workflow design, engineering coordination, and quality assurance.
                </p>
                <p>
                  With a Computer Science academic background, I draw upon Python, SQL, and systems thinking to understand technical constraints, document clear requirements, and guide work from problem framing through verified delivery.
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link to="/about" className="btn-outline-ink">
                  <span>Read full perspective &amp; focus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/skills-tools"
                  className="font-editorial italic text-sm text-[#5E412D] archive-link"
                >
                  Inspect Skills &amp; Tools →
                </Link>
              </div>
            </div>
          </div>
        </PullUpSection>
      </section>

      {/* Ornamental Double Divider */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <OrnamentalDivider variant="double" />
      </div>

      {/* 4. CHRONOLOGICAL EXPERIENCE REGISTER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pb-20">
        <PullUpSection duration={650} distance={20}>
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <BotanicalSprig className="w-5 h-5" />
                <div>
                  <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#6C4D35]">
                    Folio III · Chronological Register
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl text-[#362015]">
                    Selected Experience
                  </h2>
                </div>
              </div>
              <Link
                to="/experience"
                className="btn-outline-ink self-start sm:self-auto"
              >
                <span>Examine complete career record</span>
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
