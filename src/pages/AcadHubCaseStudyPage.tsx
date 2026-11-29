import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, CircleDashed } from 'lucide-react';
import { PullUpSection } from '../components/PullUpSection';
import {
  AcadHubHeroSchematic,
  FragmentedVsStructuredVisual,
  AcademicProgrammeModelVisual,
  AcadHubTechArchitectureDiagram
} from '../components/AcadHubVisuals';
import {
  acadHubIdentity,
  acadHubProblems,
  acadHubTargetUsers,
  acadHubModules,
  acadHubDecisions,
  acadHubEngineeringConsiderations,
  acadHubOwnershipAreas,
  acadHubStatusBoard,
  acadHubRoadmap,
  acadHubValidationMetrics,
  acadHubBetaQuestions
} from '../data/acadhub';
import acadhubBooksImg from '../assets/images/archive_acadhub_books_1795602823174.jpg';
import acadhubBooksWebp from '../assets/images/archive_acadhub_books.webp';
import { OrnamentalDivider, BotanicalSprig } from '../components/VintageOrnaments';

const sectionJumpLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'market', label: 'Market' },
  { id: 'modules', label: '6 Modules' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'ownership', label: 'Ownership' },
  { id: 'status', label: 'Status' },
  { id: 'validation', label: 'Validation' }
];

export const AcadHubCaseStudyPage: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <article className="py-10 sm:py-14 text-[#4B3021]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-14 sm:space-y-16">
        {/* 1. PROJECT HERO — ACADEMIC LIBRARY MONOGRAPH */}
        <section className="space-y-7">
          <div>
            <Link
              to="/projects"
              className="btn-outline-ink text-xs py-1.5 px-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Archive Index</span>
            </Link>
          </div>

          <PullUpSection duration={650} distance={20}>
            <header className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="archive-stamp text-[10px]">
                      {acadHubIdentity.status}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-archive text-[11px] uppercase tracking-[0.1em] text-[#6C4D35]">
                      <BotanicalSprig className="w-4 h-4" />
                      <span>Library Catalogue · {acadHubIdentity.projectType}</span>
                    </span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl text-[#3A2316] leading-[1.08]">
                    {acadHubIdentity.product}
                  </h1>
                  <p className="font-editorial italic text-xl sm:text-2xl text-[#762F32] text-balance">
                    {acadHubIdentity.tagline}
                  </p>
                  <p className="font-editorial text-base sm:text-[17px] text-[#4B3021] leading-relaxed max-w-2xl">
                    An independent product I conceived, defined, and am building end to end—owning the problem discovery, product strategy, requirements, UX, technical architecture, and full-stack frontend and backend software development.
                  </p>
                </div>

                {/* Engraved Stacked Volumes Bookplate */}
                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                  <picture>
                    <source srcSet={acadhubBooksWebp} type="image/webp" />
                    <img
                      src={acadhubBooksImg}
                      alt="Copperplate bookplate illustration of stacked university volumes"
                      width={600}
                      height={448}
                      fetchPriority="high"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-52 sm:w-60 lg:w-full max-w-[245px] h-auto object-contain engraving-print select-none"
                    />
                  </picture>
                </div>
              </div>

              {/* Catalogue Metadata Strip */}
              <dl className="paper-catalogue p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div>
                  <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#6C4D35]">
                    Role
                  </dt>
                  <dd className="font-editorial font-semibold text-[#362015] mt-0.5">
                    {acadHubIdentity.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#6C4D35]">
                    Initial Market
                  </dt>
                  <dd className="font-editorial font-semibold text-[#362015] mt-0.5">
                    {acadHubIdentity.initialMarket}
                  </dd>
                </div>
                <div>
                  <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#6C4D35]">
                    Timeline &amp; Status
                  </dt>
                  <dd className="font-editorial font-semibold text-[#362015] mt-0.5 tabular-nums">
                    {acadHubIdentity.timeline} · {acadHubIdentity.status}
                  </dd>
                </div>
                <div>
                  <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#6C4D35]">
                    Product Website
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={acadHubIdentity.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-editorial font-semibold text-[#762F32] archive-link"
                    >
                      <span>{acadHubIdentity.website}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </dd>
                </div>
              </dl>

              {/* Soft Oval Editorial Jump Index */}
              <nav
                aria-label="Case study sections"
                className="flex flex-wrap items-center gap-2 text-xs"
              >
                <span className="font-archive text-[10.5px] uppercase tracking-[0.1em] text-[#362015] mr-1">
                  Index:
                </span>
                {sectionJumpLinks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="vintage-tab py-1 px-3 text-xs border-[#4B3021]/22 bg-[#F6ECD8]/55"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </header>
          </PullUpSection>

          <AcadHubHeroSchematic />
          <OrnamentalDivider variant="floral" className="pt-2" />
        </section>

        {/* 2. OVERVIEW */}
        <section id="overview" className="scroll-mt-24">
          <PullUpSection duration={650} distance={20}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  01 · Project Overview
                </div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#3A2316] leading-snug text-balance">
                  Built around actual university curricula, not generic topics.
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-4 font-editorial text-base text-[#4B3021] leading-relaxed">
                <p className="editorial-dropcap">
                  AcadHub is a full-stack academic learning platform designed to help university students organise academic resources, prepare for examinations, access AI-assisted learning tools, and connect with peers through structured study experiences.
                </p>
                <p>
                  Rather than grouping study materials under generic subject tags that rarely match how degree programmes are taught and assessed, AcadHub is modelled around the real academic hierarchy of a university—departments, academic levels, programme tracks, and specific courses.
                </p>
                <p>
                  The initial launch focuses exclusively on Computer Science students at Lagos State University (LASU), covering 100-level through 500-level across both full-time and part-time programmes, creating a focused foundation before expanding to other departments and institutions.
                </p>
              </div>
            </div>
          </PullUpSection>
        </section>

        {/* 3. PROBLEM IDENTIFICATION */}
        <section id="problem" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-8">
          <PullUpSection duration={650} distance={20}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  02 · Problem Identification
                </div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#3A2316] leading-snug text-balance">
                  Why university study preparation breaks down before revision begins.
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <p className="font-editorial text-base text-[#4B3021] leading-relaxed">
                  University students routinely rely on fragmented, informal channels—WhatsApp groups, personal folders, and word-of-mouth networks—to locate past examination questions, lecture slides, and study handouts.
                </p>

                <ol className="divide-y divide-[#4B3021]/16">
                  {acadHubProblems.map((item, idx) => (
                    <li key={item.title} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-4">
                      <span className="font-archive text-xs text-[#762F32] pt-1 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-display text-base text-[#3A2316]">{item.title}</h3>
                        <p className="font-editorial text-sm sm:text-[15px] text-[#5A3D2B] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </PullUpSection>

          <FragmentedVsStructuredVisual />
        </section>

        {/* 4. INITIAL MARKET & TARGET USERS */}
        <section id="market" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-7">
          <PullUpSection duration={650} distance={20}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  03 · Market &amp; Strategy
                </div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#3A2316] leading-snug text-balance">
                  Deliberate depth in one department before scaling.
                </h2>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {acadHubTargetUsers.map((user, idx) => (
                  <div key={user.segment} className="p-5 paper-catalogue space-y-1.5">
                    <div className="font-archive text-[10.5px] uppercase tracking-[0.1em] text-[#762F32]">
                      Cohort 0{idx + 1}
                    </div>
                    <h3 className="font-display text-base text-[#3A2316]">{user.segment}</h3>
                    <p className="font-editorial text-sm text-[#5A3D2B] leading-relaxed">
                      {user.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </PullUpSection>

          <AcademicProgrammeModelVisual />
        </section>

        {/* 5. SIX CORE MODULES */}
        <section id="modules" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-7">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                04 · Product Architecture
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316]">
                Six Integrated Academic Modules
              </h2>
              <p className="font-editorial text-base text-[#5A3D2B] leading-relaxed">
                Designed as cohesive workflows around a student’s enrolled courses, clearly distinguishing planned MVP modules from post-validation expansions.
              </p>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {acadHubModules.map((mod) => (
              <div key={mod.code} className="p-5 sm:p-6 paper-catalogue space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#4B3021]/18">
                    <span className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                      Module {mod.code}
                    </span>
                    <span className="font-archive text-[10px] uppercase tracking-wider text-[#626044]">
                      {mod.scopeLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-lg text-[#3A2316]">{mod.title}</h3>
                  <p className="font-editorial text-sm text-[#5A3D2B] leading-relaxed">
                    {mod.summary}
                  </p>
                  <ul className="space-y-1.5 pt-1 font-editorial text-xs sm:text-[13.5px] text-[#4B3021]">
                    {mod.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-archive text-[#762F32] shrink-0">—</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {mod.guardrailTitle && mod.guardrailNote && (
                  <div className="mt-3 pt-3 border-t border-[#4B3021]/18 paper-inset p-3 space-y-1">
                    <div className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#762F32]">
                      {mod.guardrailTitle}
                    </div>
                    <p className="font-editorial text-xs text-[#4B3021] leading-relaxed">
                      {mod.guardrailNote}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 6. KEY PRODUCT DECISIONS */}
        <section id="decisions" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-6">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                05 · Key Product Decisions
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316]">
                Eight Deliberate Product Trade-Offs
              </h2>
            </div>
          </PullUpSection>

          <div className="divide-y divide-[#4B3021]/20 border-y border-[#4B3021]/25">
            {acadHubDecisions.map((decision) => (
              <div
                key={decision.number}
                className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8"
              >
                <div className="lg:col-span-5 space-y-1">
                  <span className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32] tabular-nums">
                    Decision {decision.number}
                  </span>
                  <h3 className="font-display text-base sm:text-lg text-[#3A2316] leading-snug">
                    {decision.title}
                  </h3>
                </div>
                <div className="lg:col-span-7 space-y-2 font-editorial text-sm sm:text-[15px] leading-relaxed">
                  <p className="text-[#3A2316]">{decision.rationale}</p>
                  <p className="text-[#5A3D2B]">
                    <span className="font-archive text-[10.5px] uppercase tracking-wider text-[#76573C] mr-1.5">
                      Architectural Implication:
                    </span>
                    {decision.implication}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. TECHNICAL ARCHITECTURE */}
        <section id="architecture" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-7">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                06 · Technical Architecture
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316]">
                Full-Stack Design &amp; Engineering Considerations
              </h2>
            </div>
          </PullUpSection>

          <AcadHubTechArchitectureDiagram />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {acadHubEngineeringConsiderations.map((consideration, idx) => (
              <div key={consideration} className="p-4 paper-inset space-y-1">
                <div className="font-archive text-[10px] uppercase tracking-wider text-[#762F32] tabular-nums">
                  0{idx + 1}.
                </div>
                <p className="font-editorial text-sm text-[#3A2316] leading-snug">
                  {consideration}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. END-TO-END OWNERSHIP */}
        <section id="ownership" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30">
          <PullUpSection duration={650} distance={20}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-2">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  07 · End-to-End Ownership
                </div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#3A2316] leading-snug text-balance">
                  Owning both product judgment and technical implementation.
                </h2>
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {acadHubOwnershipAreas.map((area) => (
                  <div key={area.number} className="p-5 paper-catalogue space-y-2">
                    <div className="flex items-baseline gap-2">
                      <span className="font-archive text-[10.5px] text-[#762F32] tabular-nums">
                        {area.number}.
                      </span>
                      <h3 className="font-display text-base text-[#3A2316]">{area.area}</h3>
                    </div>
                    <ul className="space-y-1.5 font-editorial text-xs sm:text-sm text-[#5A3D2B]">
                      {area.items.map((r, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-archive text-[#762F32]">—</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </PullUpSection>
        </section>

        {/* 9. STATUS & ROADMAP */}
        <section id="status" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-7">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                08 · Current Status &amp; Roadmap
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316]">
                Progress &amp; Phased Delivery Sequence
              </h2>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {(
              [
                { stage: 'Defined', items: acadHubStatusBoard.defined },
                { stage: 'In Progress', items: acadHubStatusBoard.inProgress },
                { stage: 'Upcoming', items: acadHubStatusBoard.upcoming }
              ] as const
            ).map((col) => (
              <div
                key={col.stage}
                className={`p-5 space-y-3 ${
                  col.stage === 'In Progress' ? 'paper-dossier' : 'paper-catalogue'
                }`}
              >
                <div className="flex items-center gap-2 font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32] pb-2.5 border-b border-[#4B3021]/20">
                  {col.stage === 'Defined' ? (
                    <Check className="w-3.5 h-3.5 text-[#626044]" />
                  ) : col.stage === 'In Progress' ? (
                    <Clock className="w-3.5 h-3.5" />
                  ) : (
                    <CircleDashed className="w-3.5 h-3.5 text-[#76573C]" />
                  )}
                  <span>{col.stage}</span>
                </div>
                <ul className="space-y-2 font-editorial text-sm text-[#4B3021]">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="font-archive text-xs text-[#76573C] mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {acadHubRoadmap.map((step) => (
              <div key={step.stage} className="p-4 paper-inset space-y-2">
                <div className="flex items-center justify-between gap-2 font-archive text-[10px] uppercase tracking-wider">
                  <span className="text-[#762F32]">{step.stage}</span>
                  <span className="text-[#626044]">{step.state}</span>
                </div>
                <h3 className="font-display text-sm text-[#3A2316]">{step.title}</h3>
                <ul className="space-y-1 font-editorial text-xs text-[#5A3D2B] leading-relaxed">
                  {step.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#762F32]">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 10. VALIDATION */}
        <section id="validation" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-6">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                09 · Validation Criteria
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316]">
                How Beta Utility Will Be Measured
              </h2>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-3">
              {acadHubValidationMetrics.map((m) => (
                <div key={m.metric} className="p-4 paper-catalogue space-y-1">
                  <div className="font-display text-sm text-[#3A2316]">{m.metric}</div>
                  <p className="font-editorial text-xs sm:text-sm text-[#5A3D2B] leading-relaxed">
                    {m.focus}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 p-5 sm:p-6 paper-dossier space-y-3">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                Key Questions for Controlled LASU CS Beta
              </div>
              <ul className="space-y-2.5 font-editorial text-sm text-[#3A2316] leading-relaxed">
                {acadHubBetaQuestions.map((q, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-archive text-xs text-[#762F32] mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <OrnamentalDivider variant="fleuron" />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/projects"
            className="btn-outline-ink py-2 px-5 text-sm inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Archive Index</span>
          </Link>
          <Link to="/projects/threadline" className="btn-letterpress inline-flex items-center gap-2">
            <span>Open Threadline Dossier</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
