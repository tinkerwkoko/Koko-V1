import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { PullUpSection } from '../components/PullUpSection';
import {
  OrnamentalDivider,
  CornerFlourishes,
  BotanicalSprig,
  ScallopedLabelButton
} from '../components/VintageOrnaments';
import { projectsData, featuredProjectSlugs } from '../data/projects';
import { RESUME_URL } from '../data/links';

const PORTRAIT_IMAGE_URL =
  '/assets/aistudio/file_00000000643c81f49caf9ba50d3f169b_42553a6d.png';
const EXPLORE_WORK_URL = 'https://www.kosiso.site/projects';
const EXPERIENCE_URL = 'https://www.kosiso.site/experience';

const selectedExperienceHighlights = [
  {
    code: '01',
    period: 'March 2026 – November 2026',
    company: 'SkillSift',
    role: 'Product Lead / Technical Product Manager',
    summary:
      'Owned core product areas across a talent technology platform, leading product definition and delivery across candidate and employer experiences, assessments and talent discovery.'
  },
  {
    code: '02',
    period: 'October 2025 – October 2026',
    company: 'Emerj LLC',
    role: 'Technical Product Manager',
    summary:
      'Led product work across consumer technology and energy solutions, including the development and launch of StoryTime. Combined cross-functional delivery leadership with product analytics, user research and technical product decisions.'
  },
  {
    code: '03',
    period: 'June 2026 – September 2026',
    company: 'PriceX',
    role: 'Technical Product Manager',
    summary:
      'Led product discovery and definition for a merchant-focused e-commerce platform. Worked through business and operational needs, translated research into product workflows and technical specifications, and developed an AI-assisted prototype.'
  },
  {
    code: '04',
    period: 'December 2024 – May 2025',
    company: 'Table4Thirteen',
    role: 'Product & Operations Lead',
    summary:
      'Led product and operational execution for an invite-only dining and membership concept. Delivered seven events across Nigeria and the UK, built a network of 15+ vendors and contributed to generating more than 180 leads.'
  }
];

const workingMethodSummary = [
  {
    num: '01',
    title: 'Understand the context',
    summary: 'Establish the business context, objectives and constraints.'
  },
  {
    num: '02',
    title: 'Investigate and analyse',
    summary: 'Examine processes, systems, data and underlying problems.'
  },
  {
    num: '03',
    title: 'Define the solution',
    summary: 'Translate findings into requirements, workflows and solution specifications.'
  },
  {
    num: '04',
    title: 'Coordinate implementation',
    summary: 'Align stakeholders and work with engineering teams through implementation.'
  },
  {
    num: '05',
    title: 'Test, evaluate and improve',
    summary: 'Test against requirements, investigate gaps and improve the solution.'
  }
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const featuredProjects = featuredProjectSlugs
    .map((slug) => projectsData.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleExploreWorkClick = (e: React.MouseEvent<HTMLElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate('/projects');
  };

  const handleExperienceClick = (e: React.MouseEvent<HTMLElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate('/experience');
  };

  return (
    <div className="text-[#4B3021]">
      {/* Hidden SVG Filter for Authentic Organic Deckled Cotton-Rag Paper Edges */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute w-0 h-0 overflow-hidden"
        focusable="false"
      >
        <defs>
          <filter
            id="deckled-paper-edge"
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.032"
              numOctaves="4"
              seed="7"
              result="paperNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="paperNoise"
              scale="5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* 1. CONVERSATIONAL EDITORIAL HERO — DECKLED VINTAGE CARDSTOCK SPEECH PLATE CONNECTED TO PORTRAIT */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-10 sm:pt-12 sm:pb-14">
        <PullUpSection duration={700} distance={20}>
          <div className="flex flex-col lg:flex-row-reverse items-center gap-7 lg:gap-0">
            {/* Clean Unframed Portrait with Subtle Archival Dashed Medallion Ring */}
            <div className="shrink-0 flex flex-col items-center">
              <div className="p-2 rounded-full border border-dashed border-[#4B3021]/34 bg-[#F4E9D2]/55 shadow-[0_12px_28px_-10px_rgba(54,32,21,0.2)]">
                <figure className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-60 lg:h-60 xl:w-[272px] xl:h-[272px] rounded-full overflow-hidden border border-[#4B3021]/28 bg-[#DFCCA8] select-none">
                  <img
                    src={PORTRAIT_IMAGE_URL}
                    alt="Kosiso Amamchukwu"
                    className="w-full h-full object-cover object-[center_18%] sepia-[0.04] contrast-[1.02]"
                  />
                </figure>
              </div>
            </div>

            {/* Desktop Chat Connector Bridge (Dotted Ink Thread from Deckled Speech Beak to Portrait) */}
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center shrink-0 w-[68px] xl:w-[76px] pl-[22px] pr-1"
            >
              <svg
                viewBox="0 0 48 20"
                className="w-full h-5 text-[#4B3021]/50 overflow-visible"
                fill="none"
              >
                <path
                  d="M2 10 H40"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeDasharray="3 4"
                  strokeLinecap="round"
                />
                <circle cx="44" cy="10" r="2.75" fill="#762F32" opacity="0.86" />
              </svg>
            </div>

            {/* Deckled Vintage Stationery Speech Plate Containing Verbatim Hero Copy */}
            <div className="relative z-10 flex-1 w-full p-7 sm:p-10 lg:p-11 xl:p-12">
              {/* Stacked Secondary Aged Parchment Sheet Peeking Underneath */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-[5px] translate-y-[6px] -rotate-[0.35deg] bg-[#DFCBA6]/75 opacity-80"
                style={{
                  filter:
                    'url(#deckled-paper-edge) drop-shadow(0 0 0.7px rgba(75, 48, 33, 0.32))'
                }}
              />

              {/* Unified Hand-Torn Deckled Cardstock Body + Seamless Speech Beak */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  filter:
                    'url(#deckled-paper-edge) drop-shadow(0 0 0.85px rgba(75, 48, 33, 0.52)) drop-shadow(0 9px 18px rgba(54, 32, 21, 0.16))'
                }}
              >
                <div className="absolute inset-0 paper-deckled-sheet" />

                {/* Mobile Upward Deckled Speech Beak (fused seamlessly into card edge) */}
                <div className="lg:hidden absolute -top-[19px] left-1/2 -translate-x-1/2 w-[44px] h-[24px] paper-deckled-beak-top" />

                {/* Desktop Rightward Deckled Speech Beak (fused seamlessly into card edge) */}
                <div className="hidden lg:block absolute -right-[21px] top-1/2 -translate-y-1/2 w-[26px] h-[44px] paper-deckled-beak-right" />
              </div>

              {/* Crisp Printed Victorian Double-Rule Stationery Frame & Corner Flourishes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[10px] sm:inset-[12px] border border-[#4B3021]/28"
              >
                <div className="absolute inset-[3px] border border-dotted border-[#4B3021]/22" />
                <CornerFlourishes className="text-[#4B3021]/36" />
              </div>

              {/* Crisp Editorial Hero Copy & Actions */}
              <div className="relative z-10 space-y-4 sm:space-y-5">
                <p className="font-archive text-xs sm:text-[13px] tracking-[0.05em] text-[#762F32] leading-relaxed">
                  Technical Product Manager | AI Product Manager | Project Manager | Business Analyst
                </p>

                <h1 className="font-display text-2xl sm:text-3xl lg:text-[40px] xl:text-[44px] text-[#362015] leading-[1.13] text-balance">
                  I lead product development, turning business priorities into products teams can build and take to market.
                </h1>

                <div className="space-y-3.5 max-w-[78ch] font-editorial text-[14.5px] sm:text-[15.5px] text-[#4B3021] leading-[1.78]">
                  <p>
                    I work with founders and product teams to set direction, make product and technical decisions, and lead delivery across engineering, design, data and business functions. My experience spans SaaS, e-commerce, talent technology, consumer applications and operational systems.
                  </p>

                  <p>
                    Having worked with clients and teams across Africa, Europe, the UK and North America, I bring an adaptable approach to different markets, business environments and working cultures. I adjust how I work to the organisation, its people and the problem at hand, while keeping decisions and delivery focused on business outcomes.
                  </p>

                  <p>
                    Alongside product delivery, I provide product and business consulting, helping organisations examine business challenges, assess opportunities, understand operational needs and translate findings into practical product or process solutions. I also work hands-on with AI-enabled products, using rapid prototyping and evaluation to test concepts and assess how AI capabilities translate into useful product experiences.
                  </p>
                </div>

                {/* Vintage Decorative Stationery CTAs */}
                <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-4">
                  <ScallopedLabelButton
                    href={EXPLORE_WORK_URL}
                    onClick={handleExploreWorkClick}
                  >
                    <span>Explore My Work</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </ScallopedLabelButton>

                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-ink"
                    title="View or download Curriculum Vitae (PDF)"
                  >
                    <span>View My CV</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <p className="pt-2.5 border-t border-dotted border-[#4B3021]/28 font-editorial text-[14px] sm:text-[15px] text-[#362015] leading-relaxed">
                  Have a product or team that needs moving forward?{' '}
                  <Link
                    to="/contact"
                    className="archive-link text-[#762F32] hover:text-[#5D2225]"
                  >
                    Let&apos;s talk.
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </PullUpSection>
      </section>

      {/* Ornamental Divider */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        <OrnamentalDivider variant="floral" />
      </div>

      {/* 2. ABOUT ME — DIRECTLY ON PAPER BODY ABOVE SELECTED WORK */}
      <section id="about" className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        <PullUpSection duration={650} distance={20}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center">
            {/* Left Editorial Heading Column — Vertically Centered Alongside Intro Prose */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="inline-flex items-center gap-2 font-archive text-[10.5px] tracking-[0.14em] uppercase text-[#762F32]">
                <BotanicalSprig className="w-4 h-4" />
                <span>FOLIO I · PREFATORY NOTE</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] text-[#362015] leading-[1.18] text-balance">
                Good product decisions require an understanding of the whole business.
              </h2>
            </div>

            {/* Right Editorial Prose */}
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-4 font-editorial text-[14.5px] sm:text-[15.5px] text-[#4B3021] leading-[1.8]">
                <p className="editorial-dropcap">
                  I am comfortable moving between a commercial conversation, a data question and a technical discussion. That range shapes how I evaluate opportunities, weigh trade-offs and help teams make decisions that hold up beyond the initial idea.
                </p>
                <p>
                  Working across three continents has exposed me to different business contexts, stakeholder expectations and approaches to solving problems. It has broadened my perspective on how organisations operate and what successful product decisions need to account for.
                </p>
                <p>
                  My Computer Science background, combined with experience in product leadership and business analysis, gives me a practical understanding of the relationship between business objectives, user needs, data and technical implementation.
                </p>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-5">
                <ScallopedLabelButton to="/about">
                  <span>Read About My Approach</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </ScallopedLabelButton>
              </div>
            </div>
          </div>
        </PullUpSection>
      </section>

      {/* Ornamental Divider */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-2">
        <OrnamentalDivider variant="fleuron" />
      </div>

      {/* 3. SELECTED WORK — ARCHIVAL PAPER OBJECTS */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
        <PullUpSection duration={650} distance={20}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div className="max-w-2xl space-y-2">
              <span className="font-archive text-[10.5px] tracking-[0.14em] uppercase text-[#762F32] block">
                Folio II · Curated Dossiers
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-[#362015]">
                Selected Work
              </h2>
              <p className="font-editorial text-[14.5px] sm:text-[15.5px] text-[#4B3021] leading-relaxed">
                A selection of products, technical solutions and analytical engagements I have helped shape, build or bring to delivery.
              </p>
            </div>

            <Link
              to="/projects"
              className="btn-outline-ink text-xs sm:text-sm self-start md:self-auto shrink-0"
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
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-2">
        <OrnamentalDivider variant="double" />
      </div>

      {/* 4. SELECTED EXPERIENCE — FOLIO III · CHRONICLE OF SERVICE */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
        <PullUpSection duration={650} distance={20}>
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div className="max-w-2xl space-y-2">
                <div className="font-archive text-[10.5px] tracking-[0.14em] uppercase text-[#762F32]">
                  Folio III · Chronicle of Service
                </div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#362015]">
                  Selected Experience
                </h2>
                <p className="font-editorial text-[14.5px] sm:text-[15.5px] text-[#4B3021] leading-relaxed">
                  A career spanning product leadership, technical delivery, business analysis and commercial operations.
                </p>
              </div>
              <a
                href={EXPERIENCE_URL}
                onClick={handleExperienceClick}
                className="btn-outline-ink self-start md:self-auto shrink-0"
              >
                <span>Examine Complete Chronicle</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="paper-catalogue p-5 sm:p-7 divide-y divide-dotted divide-[#4B3021]/28">
              {selectedExperienceHighlights.map((exp) => (
                <div
                  key={`${exp.code}-${exp.company}`}
                  className="py-5 first:pt-1 last:pb-1 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-baseline"
                >
                  <div className="md:col-span-3 flex items-baseline gap-2 font-archive text-xs text-[#6C4D35] tabular-nums">
                    <span className="text-[#762F32]">{exp.code} ·</span>
                    <span>{exp.period}</span>
                  </div>
                  <div className="md:col-span-3">
                    <div className="font-display text-base sm:text-lg text-[#362015] leading-snug">
                      {exp.company}
                    </div>
                    <div className="font-editorial italic text-sm text-[#762F32]">
                      {exp.role}
                    </div>
                  </div>
                  <p className="md:col-span-6 font-editorial text-sm sm:text-[14.5px] text-[#4B3021] leading-relaxed">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </PullUpSection>
      </section>

      {/* Ornamental Divider */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-2">
        <OrnamentalDivider variant="dotted" />
      </div>

      {/* 5. COMPACT HOW I WORK — FIVE-STAGE ARCHIVAL WORKING METHOD SUMMARY */}
      <section id="working-method" className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-16 sm:pb-20">
        <PullUpSection duration={650} distance={20}>
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div className="max-w-3xl space-y-2.5">
                <div className="font-archive text-[10.5px] tracking-[0.14em] uppercase text-[#762F32]">
                  Folio IV · Working Method
                </div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#362015] leading-snug">
                  Clarity in direction. Rigour in execution.
                </h2>
                <div className="space-y-2 font-editorial text-[14.5px] sm:text-[15.5px] text-[#4B3021] leading-relaxed">
                  <p>
                    I bring structure to ambiguous work, make important decisions visible and keep delivery connected to the outcomes a business needs.
                  </p>
                  <p>
                    Explore the principles and practices behind how I work, from early product decisions to implementation and evaluation.
                  </p>
                  <p className="italic text-[#6C4D35]">
                    A considered approach to understanding problems, defining solutions and working with teams to deliver them.
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 md:text-right shrink-0">
                <div className="font-archive text-[10.5px] tracking-[0.08em] text-[#6C4D35]">
                  A closer look at my working method.
                </div>
                <Link
                  to="/about#how-i-work"
                  className="btn-outline-ink text-xs sm:text-sm"
                >
                  <span>Read How I Work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Five Numbered Archival Process Plates */}
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
              {workingMethodSummary.map((stage, idx) => (
                <li
                  key={stage.num}
                  className="relative paper-catalogue paper-layered p-5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between border-b border-dotted border-[#4B3021]/30 pb-2">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[#762F32]/55 bg-[#762F32]/[0.06] font-archive text-[11px] text-[#762F32] tabular-nums">
                        {stage.num}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-archive text-[10px] tracking-[0.12em] text-[#7C5E44]"
                      >
                        {idx < workingMethodSummary.length - 1 ? '→' : '✦'}
                      </span>
                    </div>

                    <h3 className="font-display text-[15.5px] text-[#362015] leading-snug">
                      {stage.title}
                    </h3>
                  </div>

                  <p className="font-editorial text-[13px] text-[#4B3021] leading-relaxed">
                    {stage.summary}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </PullUpSection>
      </section>

      {/* Ornamental Divider */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-2">
        <OrnamentalDivider variant="floral" />
      </div>

      {/* 6. CLOSING CORRESPONDENCE INVITATION — FINAL PAGE OF AN EDITORIAL VOLUME */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-20 lg:py-24">
        <PullUpSection duration={650} distance={20}>
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center gap-2 font-archive text-[11px] tracking-[0.16em] uppercase text-[#762F32]">
              <BotanicalSprig className="w-4 h-4" />
              <span>Folio V · Correspondence</span>
              <BotanicalSprig className="w-4 h-4 -scale-x-100" />
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] text-[#362015] leading-[1.12] text-balance">
              Let&apos;s discuss what needs to move forward.
            </h2>

            <p className="font-editorial text-[15px] sm:text-[16px] text-[#4B3021] leading-[1.82] text-balance">
              Whether you are building a new product, strengthening an existing team or looking for experienced leadership across product, business consulting and technical delivery, I welcome a conversation.
            </p>

            <div className="pt-2 flex justify-center">
              <ScallopedLabelButton to="/contact">
                <span>Get in Touch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </ScallopedLabelButton>
            </div>

            <p className="font-editorial italic text-[13.5px] sm:text-sm text-[#6C4D35] pt-1 leading-relaxed">
              Open to full-time, contract and project-based opportunities across technical product management, AI product management, project management, business analysis and product or business consulting.
            </p>

            {/* Quiet Printed Page Colophon Marker */}
            <div className="pt-8 flex items-center justify-center font-archive text-[10.5px] tracking-[0.14em] text-[#76573C] select-none">
              — p. 01 · Kosiso’s Archive —
            </div>
          </div>
        </PullUpSection>
      </section>
    </div>
  );
};
