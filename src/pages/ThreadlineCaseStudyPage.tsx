import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  CircleDashed,
  AlertCircle
} from 'lucide-react';
import { PullUpSection } from '../components/PullUpSection';
import {
  ThreadlineWorkedExampleDiagram,
  ThreadlineThreeStageWorkflow,
  ThreadlineWhoDecidesFlow,
  ThreadlinePitchDeckEmbed
} from '../components/ThreadlineVisuals';
import {
  threadlineIdentity,
  threadlineNonGoals,
  threadlineCbnContext,
  threadlineProblemPoints,
  threadlineCapabilities,
  threadlineDiscoveryPillars,
  threadlineSyntheticSpecs,
  threadlineSyntheticChannels,
  threadlineHardNegatives,
  threadlineTechGroups,
  threadlineDecisions,
  threadlineGtmStages,
  threadlineStakeholders,
  threadlineMetrics,
  threadlineFinancialScenarios,
  threadlineBudgetBreakdown,
  threadlineRisks,
  threadlineRoleContributions,
  threadlineStatusBoard,
  threadlineTwelveWeekPlan
} from '../data/threadline';
import threadlineLedgerImg from '../assets/images/archive_threadline_ledger_1795602824338.jpg';
import threadlineLedgerWebp from '../assets/images/archive_threadline_ledger.webp';
import { OrnamentalDivider, BotanicalSprig } from '../components/VintageOrnaments';

const sectionJumpLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'example', label: '₦500k Example' },
  { id: 'vision', label: 'Strategy' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'validation', label: 'Validation' },
  { id: 'synthetic-data', label: 'Synthetic Data' },
  { id: 'technical', label: 'Technical' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'gtm', label: 'GTM & Model' },
  { id: 'metrics', label: 'Metrics & Budget' },
  { id: 'risks', label: 'Risks' },
  { id: 'role', label: 'My Role' },
  { id: 'status', label: 'Status' },
  { id: 'pitch-deck', label: 'Pitch Deck' }
];

export const ThreadlineCaseStudyPage: React.FC = () => {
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
        {/* 1. PROJECT HERO — FINANCIAL INVESTIGATION DOSSIER */}
        <section className="space-y-6">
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
                      {threadlineIdentity.status}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-archive text-[11px] uppercase tracking-[0.1em] text-[#6C4D35]">
                      <BotanicalSprig className="w-4 h-4" />
                      <span>Dossier Ref. TL-01 · {threadlineIdentity.category}</span>
                    </span>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl text-[#3A2316] leading-[1.08]">
                    {threadlineIdentity.product}
                  </h1>
                  <p className="font-editorial italic text-xl sm:text-2xl text-[#762F32]">
                    {threadlineIdentity.tagline}
                  </p>
                  <p className="font-editorial text-base sm:text-[17px] text-[#4B3021] leading-relaxed max-w-2xl">
                    An actively developing B2B fraud investigation and financial-crime intelligence platform built for Nigerian commercial banks—helping investigators trace multi-account fund movements, connect related activity, and assemble reviewable evidence in one workspace.
                  </p>
                </div>

                {/* Engraved Dossier Plate */}
                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                  <picture>
                    <source srcSet={threadlineLedgerWebp} type="image/webp" />
                    <img
                      src={threadlineLedgerImg}
                      alt="Copperplate illustration of an archival ledger, typewriter, and magnifying glass"
                      width={600}
                      height={448}
                      fetchPriority="high"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-56 sm:w-64 lg:w-full max-w-[260px] h-auto object-contain engraving-print select-none"
                    />
                  </picture>
                </div>
              </div>

              {/* Dossier Metadata Strip */}
              <dl className="paper-dossier p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div>
                  <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#6C4D35]">
                    My Role
                  </dt>
                  <dd className="font-editorial font-semibold text-[#362015] mt-0.5">
                    {threadlineIdentity.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#6C4D35]">
                    Team
                  </dt>
                  <dd className="font-editorial font-semibold text-[#362015] mt-0.5">
                    {threadlineIdentity.team}
                  </dd>
                </div>
                <div>
                  <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#6C4D35]">
                    Target Market
                  </dt>
                  <dd className="font-editorial font-semibold text-[#362015] mt-0.5">
                    {threadlineIdentity.market}
                  </dd>
                </div>
                <div>
                  <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#6C4D35]">
                    Development Stage
                  </dt>
                  <dd className="font-archive text-xs uppercase tracking-[0.06em] text-[#762F32] mt-1">
                    Active Development · Pre-Pilot
                  </dd>
                </div>
              </dl>

              {/* Soft Oval Section Index */}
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
          <OrnamentalDivider variant="floral" className="pt-2" />
        </section>

        {/* 2. PRODUCT OVERVIEW */}
        <section id="overview" className="scroll-mt-24">
          <PullUpSection duration={650} distance={20}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  01 · Product Overview
                </div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#3A2316] leading-snug text-balance">
                  One workspace for tracing connected funds and organising evidence.
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-5">
                <div className="space-y-3.5 font-editorial text-base text-[#4B3021] leading-relaxed">
                  <p className="editorial-dropcap">
                    Threadline is a B2B financial-crime investigation platform in active development for Nigerian commercial banks. It helps fraud investigators examine suspicious transactions in context, trace how funds move across connected accounts, uncover relationships between accounts, and compile reviewable evidence.
                  </p>
                  <p>
                    Stolen money rarely stops in a single receiving account. Individual transfers often look ordinary on their own, while the broader movement of funds across linked accounts reveals suspicious structure. Threadline brings transaction relationships, fund movement, investigation context, and supporting evidence into one unified workspace.
                  </p>
                  <p>
                    Threadline is positioned strictly as a <strong className="font-semibold text-[#3A2316]">complementary investigation layer</strong> alongside existing bank fraud-monitoring and AML systems—not a replacement. Analysts retain full responsibility for reviewing evidence and deciding what action to take through their bank’s established processes.
                  </p>
                </div>

                <div className="p-5 paper-inset space-y-2.5">
                  <div className="font-archive text-[10.5px] uppercase tracking-[0.12em] text-[#762F32]">
                    Explicit Scope &amp; Non-Goal Boundaries
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-editorial text-sm text-[#4B3021]">
                    {threadlineNonGoals.map((boundary) => (
                      <li key={boundary} className="flex items-start gap-2">
                        <span className="font-archive text-[#762F32] shrink-0">—</span>
                        <span>{boundary}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </PullUpSection>
        </section>

        {/* 3. THE PROBLEM */}
        <section id="problem" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-8">
          <PullUpSection duration={650} distance={20}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  02 · The Problem
                </div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#3A2316] leading-snug text-balance">
                  Why examining single transactions misses coordinated fund movement.
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-6">
                {/* CBN Industry Record */}
                <div className="p-5 paper-catalogue space-y-4">
                  <div className="font-archive text-[10.5px] uppercase tracking-[0.1em] text-[#76573C]">
                    Industry Record · {threadlineCbnContext.source}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <div className="font-display text-2xl sm:text-3xl text-[#3A2316] tabular-nums">
                        {threadlineCbnContext.attemptedTotal}
                      </div>
                      <div className="font-archive text-[10px] text-[#76573C] mt-0.5">
                        Attempted (2020–25)
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-2xl sm:text-3xl text-[#762F32] tabular-nums">
                        {threadlineCbnContext.actualLossTotal}
                      </div>
                      <div className="font-archive text-[10px] text-[#76573C] mt-0.5">
                        Actual Losses
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-2xl sm:text-3xl text-[#3A2316] tabular-nums">
                        {threadlineCbnContext.lossRate}
                      </div>
                      <div className="font-archive text-[10px] text-[#76573C] mt-0.5">
                        Got Through
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-2xl sm:text-3xl text-[#3A2316] tabular-nums">
                        {threadlineCbnContext.year2025Loss}
                      </div>
                      <div className="font-archive text-[10px] text-[#76573C] mt-0.5">
                        2025 Industry Loss
                      </div>
                    </div>
                  </div>
                  <p className="font-editorial text-xs sm:text-[13px] text-[#5A3D2B] leading-relaxed pt-3 border-t border-[#4B3021]/18">
                    {threadlineCbnContext.caveat}
                  </p>
                </div>

                <ol className="divide-y divide-[#4B3021]/16">
                  {threadlineProblemPoints.map((item, idx) => (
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
        </section>

        {/* 4. THE TRANSACTION EXAMPLE */}
        <section id="example" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-6">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                03 · Worked Transaction Example
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316] leading-snug text-balance">
                How ₦500,000 disappears across five accounts in 14 minutes.
              </h2>
              <p className="font-editorial text-base text-[#5A3D2B] leading-relaxed">
                Switch between the connected fund-flow path and isolated transaction rows to see why single-row queues obscure coordinated layering.
              </p>
            </div>
          </PullUpSection>

          <ThreadlineWorkedExampleDiagram />
        </section>

        {/* 5. PRODUCT VISION AND STRATEGY */}
        <section id="vision" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30">
          <PullUpSection duration={650} distance={20}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  04 · Product Vision &amp; Strategy
                </div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#3A2316] leading-snug text-balance">
                  Strengthening bank investigation teams without disrupting core controls.
                </h2>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-5 paper-catalogue space-y-2">
                  <span className="font-archive text-[10.5px] uppercase tracking-[0.12em] text-[#762F32]">
                    Strategic Wedge
                  </span>
                  <h3 className="font-display text-base text-[#3A2316]">
                    Post-alert investigation intelligence, not rip-and-replace
                  </h3>
                  <p className="font-editorial text-sm text-[#5A3D2B] leading-relaxed">
                    Commercial banks already run real-time fraud monitoring and AML rules. Threadline focuses squarely on the post-alert bottleneck—linking accounts, reconstructing fund flows, and assembling defensible evidence.
                  </p>
                </div>

                <div className="p-5 paper-catalogue space-y-2">
                  <span className="font-archive text-[10.5px] uppercase tracking-[0.12em] text-[#762F32]">
                    MVP Discipline
                  </span>
                  <h3 className="font-display text-base text-[#3A2316]">
                    Explainability &amp; analyst trust before model complexity
                  </h3>
                  <p className="font-editorial text-sm text-[#5A3D2B] leading-relaxed">
                    Every priority ranking in the MVP is backed by transparent rule-based reasons tied to visible account relationships—earning trust with investigators, risk officers, and security reviewers.
                  </p>
                </div>
              </div>
            </div>
          </PullUpSection>
        </section>

        {/* 6. PRODUCT CAPABILITIES AND WORKFLOWS */}
        <section id="capabilities" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-8">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                05 · Product Capabilities &amp; Workflows
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316]">
                Spot it. Connect it. Explain it.
              </h2>
              <p className="font-editorial text-base text-[#5A3D2B] leading-relaxed">
                Threadline organises financial-crime investigation into three connected stages, distinguishing active engineering work from planned post-MVP capabilities.
              </p>
            </div>
          </PullUpSection>

          <ThreadlineThreeStageWorkflow />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {threadlineCapabilities.map((cap) => (
              <div key={cap.title} className="p-4 sm:p-5 paper-inset space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base text-[#3A2316] leading-snug">
                    {cap.title}
                  </h3>
                  <span
                    className={
                      cap.stage === 'In Progress'
                        ? 'archive-stamp text-[9.5px] shrink-0'
                        : 'archive-stamp-olive text-[9.5px] shrink-0'
                    }
                  >
                    {cap.stage}
                  </span>
                </div>
                <p className="font-editorial text-sm text-[#5A3D2B] leading-relaxed">
                  {cap.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. DISCOVERY AND VALIDATION */}
        <section id="validation" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30">
          <PullUpSection duration={650} distance={20}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  06 · Discovery &amp; Validation
                </div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#3A2316] leading-snug text-balance">
                  Grounded in practitioner interviews and honest prospect boundaries.
                </h2>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#4B3021]/18 border-y border-[#4B3021]/22">
                {threadlineDiscoveryPillars.map((item) => (
                  <div key={item.label} className="py-5 space-y-1.5">
                    <div className="font-archive text-[10.5px] uppercase tracking-[0.12em] text-[#762F32]">
                      {item.label}
                    </div>
                    <h3 className="font-display text-base sm:text-lg text-[#3A2316]">
                      {item.headline}
                    </h3>
                    <p className="font-editorial text-sm sm:text-[15px] text-[#5A3D2B] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </PullUpSection>
        </section>

        {/* 8. SYNTHETIC DATA AND EVALUATION */}
        <section id="synthetic-data" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30">
          <PullUpSection duration={650} distance={20}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-2">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  07 · Synthetic Data &amp; Evaluation
                </div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#3A2316] leading-snug text-balance">
                  Testing on realistic Nigerian banking noise before touching bank data.
                </h2>
                <p className="font-editorial italic text-sm text-[#6E5037]">
                  Controlled testing conditions—not proven production bank performance.
                </p>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {threadlineSyntheticSpecs.map((spec) => (
                    <div key={spec.label} className="p-4 paper-catalogue">
                      <div className="font-display text-2xl text-[#3A2316] tabular-nums">
                        {spec.value}
                      </div>
                      <div className="font-editorial text-xs font-semibold text-[#4B3021] mt-1">
                        {spec.label}
                      </div>
                      <div className="font-archive text-[10px] text-[#76573C] mt-0.5">
                        {spec.note}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-5 paper-inset space-y-3">
                  <div className="font-archive text-[10.5px] uppercase tracking-[0.12em] text-[#762F32]">
                    Nigerian Channel Realism &amp; Deterministic Seeds
                  </div>
                  <p className="font-editorial text-sm sm:text-[15px] text-[#4B3021] leading-relaxed">
                    Simulates local Nigerian banking realities: messy transfer narrations, external counterparties visible only by account number and bank code, and deterministic seeds for reproducible engineering experiments across:
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-archive text-xs text-[#3A2316]">
                    {threadlineSyntheticChannels.map((ch, idx) => (
                      <React.Fragment key={ch}>
                        <span>{ch}</span>
                        {idx < threadlineSyntheticChannels.length - 1 && (
                          <span aria-hidden="true" className="text-[#76573C]">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#76573C]">
                    Legitimate Lookalike (Hard-Negative) Stress Tests
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {threadlineHardNegatives.map((item) => (
                      <div key={item.pattern} className="p-4 paper-catalogue space-y-1.5">
                        <h3 className="font-display text-sm text-[#3A2316]">{item.pattern}</h3>
                        <p className="font-editorial text-xs sm:text-[13px] text-[#5A3D2B] leading-relaxed">
                          {item.whyItMatters}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </PullUpSection>
        </section>

        {/* 9. TECHNICAL AND ENTERPRISE CONSIDERATIONS */}
        <section id="technical" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-6">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                08 · Technical &amp; Enterprise Considerations
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316] text-balance">
                Engineered for regulated bank infrastructure—separating decisions, active build, and future hardening.
              </h2>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {threadlineTechGroups.map((group) => (
              <div key={group.statusLabel} className="paper-catalogue p-5 sm:p-6 space-y-4">
                <div className="space-y-1.5 pb-3 border-b border-[#4B3021]/20">
                  <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                    {group.statusLabel}
                  </div>
                  <p className="font-editorial text-xs sm:text-[13px] text-[#6E5037] leading-relaxed">
                    {group.summary}
                  </p>
                </div>

                <div className="space-y-3.5">
                  {group.items.map((item) => (
                    <div key={item.area} className="space-y-1">
                      <h3 className="font-display text-sm text-[#3A2316]">{item.area}</h3>
                      <p className="font-editorial text-xs sm:text-[13px] text-[#5A3D2B] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 10. PRODUCT DECISIONS AND TRADE-OFFS */}
        <section id="decisions" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-6">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                09 · Product Decisions &amp; Trade-Offs
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316] text-balance">
                Seven deliberate boundaries shaping what Threadline builds.
              </h2>
            </div>
          </PullUpSection>

          <div className="divide-y divide-[#4B3021]/20 border-y border-[#4B3021]/25">
            {threadlineDecisions.map((item) => (
              <div
                key={item.number}
                className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8"
              >
                <div className="lg:col-span-5 space-y-1">
                  <span className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32] tabular-nums">
                    Decision {item.number}
                  </span>
                  <h3 className="font-display text-base sm:text-lg text-[#3A2316] leading-snug">
                    {item.title}
                  </h3>
                </div>
                <div className="lg:col-span-7 space-y-2 font-editorial text-sm sm:text-[15px] leading-relaxed">
                  <p className="font-medium text-[#3A2316]">{item.decision}</p>
                  <p className="text-[#5A3D2B]">
                    <span className="font-archive text-[10.5px] uppercase tracking-wider text-[#76573C] mr-1.5">
                      Rationale:
                    </span>
                    {item.rationale}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 11. GO-TO-MARKET AND BUSINESS MODEL */}
        <section id="gtm" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-7">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                10 · Go-to-Market &amp; Business Model
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316] text-balance">
                A staged enterprise path built for commercial banking procurement.
              </h2>
              <p className="font-editorial text-base text-[#5A3D2B] leading-relaxed">
                Proposed B2B go-to-market plan and revenue structure—not a completed rollout. Target banks are Nigerian commercial banks with high digital volumes, established fraud teams, and existing monitoring engines.
              </p>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {threadlineGtmStages.map((stage) => (
              <div
                key={stage.step}
                className={`p-5 space-y-2 ${stage.active ? 'paper-dossier' : 'paper-catalogue'}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32]">
                    Stage {stage.step}
                  </span>
                  {stage.active && (
                    <span className="archive-stamp text-[9px]">Active Now</span>
                  )}
                </div>
                <h3 className="font-display text-lg text-[#3A2316]">{stage.name}</h3>
                <p className="font-editorial text-xs sm:text-[13px] text-[#5A3D2B] leading-relaxed">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 paper-catalogue p-5 sm:p-6 space-y-3">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                Enterprise Bank Stakeholder Map
              </div>
              <div className="divide-y divide-[#4B3021]/18">
                {threadlineStakeholders.map((item) => (
                  <div
                    key={item.group}
                    className="py-3 first:pt-1 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
                  >
                    <div className="sm:col-span-4">
                      <div className="font-display text-sm text-[#3A2316]">{item.group}</div>
                      <div className="font-editorial italic text-xs text-[#762F32] mt-0.5">
                        {item.roles}
                      </div>
                    </div>
                    <div className="sm:col-span-8 font-editorial text-xs sm:text-sm text-[#5A3D2B] leading-relaxed">
                      {item.focus}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 paper-inset p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  Proposed Revenue Model
                </div>
                <ul className="space-y-2 font-editorial text-sm text-[#4B3021]">
                  <li>• <strong className="text-[#3A2316]">Enterprise Licensing:</strong> Annual platform licence per deploying bank.</li>
                  <li>• <strong className="text-[#3A2316]">Implementation:</strong> Dedicated setup, mapping, and onboarding.</li>
                  <li>• <strong className="text-[#3A2316]">Maintenance &amp; Support:</strong> Ongoing support, tuning, and security updates.</li>
                  <li>• <strong className="text-[#3A2316]">Optional Exclusivity:</strong> Separately priced &amp; contractually bounded while retaining core IP.</li>
                </ul>
              </div>
              <p className="font-archive text-[10.5px] text-[#76573C] pt-3 border-t border-dotted border-[#4B3021]/30">
                Proposed commercial framework — subject to pilot validation.
              </p>
            </div>
          </div>
        </section>

        {/* 12. SUCCESS METRICS, VALUE SCENARIOS & 12-WEEK BUDGET */}
        <section id="metrics" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-8">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                11 · Success Metrics, Value Model &amp; Proposed Budget
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316] text-balance">
                Measurement criteria and explicit planning assumptions.
              </h2>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {threadlineMetrics.map((item, idx) => (
              <div key={item.metric} className="p-4 paper-catalogue space-y-1.5">
                <span className="font-archive text-[10px] uppercase tracking-wider text-[#762F32] tabular-nums">
                  Metric 0{idx + 1}
                </span>
                <h3 className="font-display text-sm text-[#3A2316] leading-snug">{item.metric}</h3>
                <p className="font-editorial text-xs text-[#5A3D2B] leading-relaxed">
                  {item.purpose}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Value Scenarios Table */}
            <div className="lg:col-span-6 paper-catalogue p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                    Illustrative Value Scenarios
                  </span>
                  <span className="archive-stamp-olive text-[9.5px]">Planning Assumptions</span>
                </div>

                <div className="p-3 paper-inset font-archive text-xs text-[#3A2316] leading-relaxed">
                  Hours saved per case × cases per month × analyst cost per hour = estimated monthly savings
                </div>

                <p className="font-editorial text-xs sm:text-sm text-[#5A3D2B]">
                  Illustrative inputs: <strong className="text-[#3A2316] tabular-nums">400 cases/month</strong> and{' '}
                  <strong className="text-[#3A2316] tabular-nums">₦4,000/analyst hour</strong>:
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#4B3021]/30 font-archive text-[10px] uppercase tracking-wider text-[#76573C]">
                        <th className="py-2 pr-3 font-normal">Scenario</th>
                        <th className="py-2 pr-3 font-normal text-right">Saved / Case</th>
                        <th className="py-2 pr-3 font-normal text-right">Monthly</th>
                        <th className="py-2 font-normal text-right">Annual</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#4B3021]/15 tabular-nums">
                      {threadlineFinancialScenarios.map((row) => (
                        <tr key={row.scenario}>
                          <td className="py-2.5 pr-3 font-display text-sm text-[#3A2316]">
                            {row.scenario}
                          </td>
                          <td className="py-2.5 pr-3 text-right font-archive text-xs text-[#4B3021]">
                            {row.hoursSavedPerCase}
                          </td>
                          <td className="py-2.5 pr-3 text-right font-archive text-xs text-[#4B3021]">
                            {row.monthlySavings}
                          </td>
                          <td className="py-2.5 text-right font-archive text-xs font-bold text-[#762F32]">
                            {row.annualSavings}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="p-3 paper-inset flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#762F32] shrink-0 mt-0.5" />
                <p className="font-editorial text-xs text-[#5A3D2B] leading-relaxed">
                  Illustrative planning assumptions for pilot ROI discussions—not measured customer savings.
                </p>
              </div>
            </div>

            {/* Proposed 12-Week Budget */}
            <div className="lg:col-span-6 paper-dossier p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                    Proposed 12-Week Budget
                  </span>
                  <span className="archive-stamp text-[9.5px]">Proposed Budget</span>
                </div>

                <div className="flex items-baseline justify-between pb-3 border-b border-[#4B3021]/25">
                  <span className="font-editorial text-sm text-[#5A3D2B]">
                    Total proposed allocation (incl. ~10% contingency)
                  </span>
                  <span className="font-display text-2xl sm:text-3xl text-[#3A2316] tabular-nums">
                    ₦20.6m
                  </span>
                </div>

                <div className="divide-y divide-[#4B3021]/16">
                  {threadlineBudgetBreakdown.map((item) => (
                    <div key={item.category} className="py-2.5 flex items-start justify-between gap-4">
                      <div>
                        <div className="font-editorial text-sm font-semibold text-[#3A2316]">
                          {item.category}
                        </div>
                        <div className="font-editorial text-xs text-[#6E5037]">{item.basis}</div>
                      </div>
                      <span className="font-archive text-xs text-[#3A2316] tabular-nums shrink-0 pt-0.5">
                        {item.allocation}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="font-editorial text-xs text-[#5A3D2B] leading-relaxed pt-3 border-t border-dotted border-[#4B3021]/30">
                <strong className="text-[#3A2316]">Intended outcome:</strong> Pilot-ready product, security review addressed, and bank pilot plan prepared. Proposed development budget—not funds already raised or spent.
              </p>
            </div>
          </div>
        </section>

        {/* 13. RISKS AND GOVERNANCE */}
        <section id="risks" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-7">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                12 · Risks, Mitigations &amp; Governance
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316] text-balance">
                Designing conservatively for banking risk and human accountability.
              </h2>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {threadlineRisks.map((item) => (
              <div key={item.risk} className="p-5 paper-catalogue space-y-2">
                <h3 className="font-display text-base text-[#3A2316] leading-snug">{item.risk}</h3>
                <p className="font-editorial text-sm text-[#5A3D2B] leading-relaxed">
                  {item.mitigation}
                </p>
              </div>
            ))}
          </div>

          <ThreadlineWhoDecidesFlow />
        </section>

        {/* 14. MY ROLE AND CONTRIBUTION */}
        <section id="role" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30">
          <PullUpSection duration={650} distance={20}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4 space-y-2.5">
                <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                  13 · My Role &amp; Contribution
                </div>
                <h2 className="font-display text-2xl sm:text-[26px] text-[#3A2316] leading-snug text-balance">
                  Product Manager &amp; Business Analyst collaborating with six developers.
                </h2>
                <p className="font-editorial text-sm text-[#5A3D2B] leading-relaxed">
                  Within Team Dark Matrix (six developers and one Product Manager), I own product direction, business analysis, requirements, validation synthesis, and ongoing delivery alignment as we actively build Threadline together.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {threadlineRoleContributions.map((item) => (
                  <div key={item.area} className="p-4 sm:p-5 paper-inset space-y-1.5">
                    <h3 className="font-display text-sm sm:text-base text-[#3A2316]">{item.area}</h3>
                    <p className="font-editorial text-xs sm:text-sm text-[#5A3D2B] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </PullUpSection>
        </section>

        {/* 15. CURRENT DEVELOPMENT STATUS AND MILESTONES */}
        <section id="status" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-7">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                14 · Development Status &amp; Next Milestones
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316] text-balance">
                Honest delivery progress across foundation, active build, and pre-pilot readiness.
              </h2>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="p-5 paper-catalogue space-y-3">
              <div className="flex items-center gap-2 font-archive text-[11px] uppercase tracking-[0.12em] text-[#3A2316] pb-2.5 border-b border-[#4B3021]/20">
                <Check className="w-3.5 h-3.5 text-[#626044]" />
                <span>Completed</span>
              </div>
              <ul className="space-y-2 font-editorial text-sm text-[#4B3021]">
                {threadlineStatusBoard.completed.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-archive text-xs text-[#626044] mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 paper-dossier space-y-3">
              <div className="flex items-center gap-2 font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32] pb-2.5 border-b border-[#762F32]/25">
                <Clock className="w-3.5 h-3.5" />
                <span>In Progress</span>
              </div>
              <ul className="space-y-2 font-editorial text-sm text-[#3A2316]">
                {threadlineStatusBoard.inProgress.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-archive text-xs text-[#762F32] mt-0.5">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 paper-catalogue space-y-3">
              <div className="flex items-center gap-2 font-archive text-[11px] uppercase tracking-[0.12em] text-[#6E5037] pb-2.5 border-b border-[#4B3021]/20">
                <CircleDashed className="w-3.5 h-3.5" />
                <span>Planned</span>
              </div>
              <ul className="space-y-2 font-editorial text-sm text-[#5A3D2B]">
                {threadlineStatusBoard.planned.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-archive text-xs text-[#76573C] mt-0.5">○</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-5 sm:p-6 paper-inset space-y-4">
            <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
              Proposed 12-Week Proof &amp; Validation Sequence
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {threadlineTwelveWeekPlan.map((block) => (
                <div key={block.window} className="p-4 paper-catalogue space-y-2">
                  <div className="font-archive text-[10.5px] uppercase tracking-wider text-[#762F32]">
                    {block.window}
                  </div>
                  <h3 className="font-display text-sm text-[#3A2316]">{block.focus}</h3>
                  <ul className="space-y-1.5 font-editorial text-xs text-[#5A3D2B] leading-relaxed">
                    {block.deliverables.map((del) => (
                      <li key={del}>• {del}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 16. PITCH DECK */}
        <section id="pitch-deck" className="scroll-mt-24 pt-10 border-t border-dotted border-[#4B3021]/30 space-y-6">
          <PullUpSection duration={650} distance={20}>
            <div className="max-w-3xl space-y-1.5">
              <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                15 · Pitch Deck &amp; Supporting Documentation
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] text-[#3A2316]">
                Inspect the complete Threadline pitch deck.
              </h2>
              <p className="font-editorial text-base text-[#5A3D2B] leading-relaxed">
                All 11 slides covering CBN context, the ₦500k worked example, discovery insights, synthetic data plan, commercial stages, illustrative value scenarios, proposed 12-week budget, and human-in-the-loop governance.
              </p>
            </div>
          </PullUpSection>

          <ThreadlinePitchDeckEmbed />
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
          <Link
            to="/projects/acadhub"
            className="btn-letterpress inline-flex items-center gap-2"
          >
            <span>Examine AcadHub Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
