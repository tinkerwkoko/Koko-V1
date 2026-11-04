import React, { useState } from 'react';
import {
  Compass,
  FileCheck2,
  Terminal,
  Briefcase,
  Building2,
  ExternalLink,
  ChevronDown,
  FileText,
  ArrowUpRight
} from 'lucide-react';
import { experienceData } from '../data/experience';
import { trajectoryMilestones } from '../data/trajectory';
import { PullUpSection } from '../components/PullUpSection';
import { RESUME_URL } from '../data/links';

interface Pillar {
  id: string;
  title: string;
  teaser: string;
  fullText: string[];
  icon: React.ReactNode;
}

const pillars: Pillar[] = [
  {
    id: 'tpm',
    title: 'Technical Product Management',
    teaser: 'MVP scoping, PRD/FRD/TRD specs, screen-level acceptance criteria & squad release coordination.',
    fullText: [
      'I define MVP scope, author comprehensive PRD/FRD/TRD documentation, and break requirements into screen-specific tickets with Gherkin acceptance criteria.',
      'I coordinate cross-functional squads through design reviews, staging QA, and iterative production releases.',
      'Experienced in backlog grooming, dependency mapping, technical sprint planning, and unblocking engineering deliverables.'
    ],
    icon: <Compass className="w-4 h-4" />
  },
  {
    id: 'ba',
    title: 'Business Analysis & Operations',
    teaser: 'As-Is/To-Be BPMN workflows, audit-ready BRDs, RACI governance & reconciliation controls.',
    fullText: [
      'I examine how operational systems run, uncover root causes of data inaccuracy, and map As-Is/To-Be BPMN workflows.',
      'Author audit-ready BRDs and SOPs, establish RACI governance, and design inventory and reconciliation controls.',
      'Translate fuzzy stakeholder requests into verifiable technical acceptance criteria and operational metrics.'
    ],
    icon: <FileCheck2 className="w-4 h-4" />
  },
  {
    id: 'swe',
    title: 'Software Engineering & Systems',
    teaser: 'Full-stack prototypes, schema design, REST API contracts, auth flows & modern frontend/backend integration.',
    fullText: [
      'I build interactive frontend products and use AI models and AI-assisted coding tools to develop full-stack prototypes.',
      'I work with entity-relationship schemas, REST API contracts, authentication flows, state management, and frontend/backend integration to translate product requirements into functional applications.',
      'Work with structured JSON architectures and coding agents to support technical and data-related workflows.'
    ],
    icon: <Terminal className="w-4 h-4" />
  },
  {
    id: 'data',
    title: 'AI & Data Workflows',
    teaser: 'Extracting, cleaning, reconciling inconsistent records via Python, SQL, and data analysis.',
    fullText: [
      'My data work includes extracting, cleaning, reconciling, and structuring inconsistent records using Python, SQL, and spreadsheets.',
      'Conduct exploratory analysis, investigate patterns across multi-table datasets, and evaluate pipeline accuracy.',
      'Build reproducible data scripts to audit transactional integrity and system metrics.'
    ],
    icon: <Briefcase className="w-4 h-4" />
  }
];

export const ExperiencePage: React.FC = () => {
  // Manual click-to-toggle state (no hover trigger)
  const [openPillars, setOpenPillars] = useState<Record<string, boolean>>({});
  const [openExps, setOpenExps] = useState<Record<string, boolean>>({});

  const togglePillar = (id: string) => {
    setOpenPillars((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExp = (company: string) => {
    setOpenExps((prev) => ({ ...prev, [company]: !prev[company] }));
  };

  return (
    <div className="py-12 md:py-20 bg-[#F8F2EF] dark:bg-[#0C0C0C] text-[#4A3540] dark:text-neutral-100 min-h-screen transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        
        {/* Header */}
        <PullUpSection duration={750} distance={32}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-[#E5E0DB] dark:border-[#222222]">
            <div className="max-w-3xl space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-semibold">
                EXPERIENCE & TRACK RECORD
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white">
                Experience & Capabilities
              </h1>
              <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                Professional history across technical product management, business analysis, software development, and systems engineering.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white bg-white dark:bg-[#141416] border border-[#E5E0DB] dark:border-[#262628] hover:bg-neutral-50 dark:hover:bg-[#1E1E22] rounded-lg transition-all shadow-xs cursor-pointer group"
                title="View / Download official CV on Google Drive"
              >
                <FileText className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
                <span>Download CV (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>
        </PullUpSection>

        {/* SECTION 1: WHAT I BRING (DISCIPLINARY PILLARS) */}
        <section className="space-y-6">
          <PullUpSection duration={700} distance={28}>
            <div className="flex items-baseline justify-between border-b border-[#E4D0D9] dark:border-[#222222] pb-3">
              <div>
                <span className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400 block">
                  CORE DOMAINS
                </span>
                <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1">
                  What I bring
                </h2>
              </div>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((pillar) => {
              const expanded = !!openPillars[pillar.id];
              return (
                <div
                  key={pillar.id}
                  onClick={() => togglePillar(pillar.id)}
                  className={`bg-[#FFFCFA] dark:bg-[#141414] border transition-colors duration-150 rounded-lg dark:rounded p-5 flex flex-col justify-between cursor-pointer select-none ${
                    expanded
                      ? 'border-[#D9BFCC] dark:border-[#383838] shadow-xs'
                      : 'border-[#E4D0D9] dark:border-[#222222] hover:border-[#D9BFCC] dark:hover:border-[#2E2E2E]'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-md bg-[#F1E7E6] dark:bg-[#1C1C1C] text-[#4A3540] dark:text-neutral-200 flex items-center justify-center">
                        {pillar.icon}
                      </div>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#85697A] dark:text-neutral-400 transition-transform duration-300 ${
                          expanded ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </div>

                    <h3 className="text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white leading-snug">
                      {pillar.title}
                    </h3>

                    <p className="text-xs font-heading dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                      {pillar.teaser}
                    </p>

                    {/* Butter-Smooth Hardware-Accelerated Expansion */}
                    <div
                      className={`hover-expand-grid ${
                        expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-2.5 mt-2.5 border-t border-[#E4D0D9] dark:border-[#222222] space-y-1.5">
                          {pillar.fullText.map((paragraph, pIdx) => (
                            <p key={pIdx} className="text-xs font-heading dark:font-sans text-[#5C4652] dark:text-neutral-300 leading-relaxed">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: PRODUCTION ROLES & WORK */}
        <section className="space-y-6">
          <PullUpSection duration={700} distance={28}>
            <div className="flex items-baseline justify-between border-b border-[#E4D0D9] dark:border-[#222222] pb-3">
              <div>
                <span className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400 block">
                  ROLES & WORKSTREAMS
                </span>
                <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1">
                  Professional Experience
                </h2>
              </div>
            </div>
          </PullUpSection>

          <div className="space-y-4">
            {experienceData.map((exp) => {
              const expanded = !!openExps[exp.company];
              return (
                <article
                  key={exp.company}
                  onClick={() => toggleExp(exp.company)}
                  className={`p-5 sm:p-6 bg-[#FFFCFA] dark:bg-[#141414] border transition-colors duration-150 rounded-lg dark:rounded cursor-pointer select-none ${
                    expanded
                      ? 'border-[#D9BFCC] dark:border-[#383838] shadow-xs'
                      : 'border-[#E4D0D9] dark:border-[#222222] hover:border-[#D9BFCC] dark:hover:border-[#2E2E2E]'
                  }`}
                >
                  {/* Summary Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-[#EBDCE3] dark:border-[#1F1F1F] pb-3.5">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Building2 className="w-4 h-4 text-[#85697A] dark:text-neutral-400 shrink-0" />
                        <h3 className="text-base sm:text-lg font-heading dark:font-sans font-bold text-[#4A3540] dark:text-white">
                          {exp.company}
                        </h3>
                        {exp.website && (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-xs font-mono text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white transition-colors"
                          >
                            <span>{exp.website.replace('https://', '')}</span>
                            <ExternalLink className="w-3 h-3 text-[#85697A] dark:text-neutral-500" />
                          </a>
                        )}
                      </div>
                      <div className="text-xs sm:text-sm font-heading dark:font-sans font-medium text-[#6B5261] dark:text-neutral-300 mt-0.5">
                        {exp.role}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="text-xs font-mono text-[#85697A] dark:text-neutral-400 sm:text-right">
                        <div className="text-[#4A3540] dark:text-white font-medium">{exp.period}</div>
                        <div className="text-[#85697A] dark:text-neutral-500">
                          {exp.arrangement}
                          {exp.location ? ` · ${exp.location}` : ''}
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#85697A] dark:text-neutral-400 shrink-0 transition-transform duration-300 ${
                          expanded ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Summary teaser */}
                  <p className="text-xs sm:text-sm font-heading dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed pt-3">
                    {exp.summary}
                  </p>

                  {/* Butter-Smooth Hardware-Accelerated Expansion */}
                  <div
                    className={`hover-expand-grid ${
                      expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mt-4 pt-4 border-t border-[#EBDCE3] dark:border-[#1F1F1F] space-y-4">
                        {/* Responsibilities */}
                        <div className="space-y-2">
                          <span className="text-[11px] font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400 block">
                            Core Responsibilities & Delivery
                          </span>
                          <ul className="space-y-1.5 text-xs sm:text-[13px] font-heading dark:font-sans text-[#5C4652] dark:text-neutral-300 pl-4 list-disc marker:text-[#D9BFCC] dark:marker:text-neutral-600">
                            {exp.responsibilities.map((resp, rIdx) => (
                              <li key={rIdx} className="leading-relaxed">
                                {resp}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Workstreams */}
                        {exp.workstreams && exp.workstreams.length > 0 && (
                          <div className="space-y-3 pt-2">
                            <span className="text-[11px] font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400 block">
                              Assigned Workstreams
                            </span>
                            <div className="grid grid-cols-1 gap-2.5">
                              {exp.workstreams.map((ws, wIdx) => (
                                <div
                                  key={wIdx}
                                  className="p-3 bg-[#F8F2EF] dark:bg-[#181818] border border-[#E4D0D9] dark:border-[#262626] rounded-md space-y-1"
                                >
                                  <div className="flex items-baseline justify-between gap-2">
                                    <h4 className="text-xs sm:text-sm font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                                      {ws.title}
                                    </h4>
                                    <span className="text-[10px] font-mono text-[#85697A] dark:text-neutral-400">
                                      {ws.type}
                                    </span>
                                  </div>
                                  <p className="text-xs font-heading dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                                    {ws.summary}
                                  </p>
                                  {ws.contributions && (
                                    <ul className="mt-1 space-y-0.5 text-xs font-heading dark:font-sans text-[#5C4652] dark:text-neutral-300 pl-3 list-disc marker:text-[#D9BFCC] dark:marker:text-neutral-600">
                                      {ws.contributions.map((c, cIdx) => (
                                        <li key={cIdx}>{c}</li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Outcomes */}
                        {exp.outcomes && exp.outcomes.length > 0 && (
                          <div className="space-y-1.5 pt-2">
                            <span className="text-[11px] font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400 block">
                              Recorded Outcomes
                            </span>
                            <ul className="space-y-1 text-xs font-heading dark:font-sans text-[#4A3540] dark:text-neutral-200 pl-4 list-disc marker:text-[#6B4B5C] dark:marker:text-white">
                              {exp.outcomes.map((out, oIdx) => (
                                <li key={oIdx}>{out}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Tools as clean unboxed text tags */}
                        {exp.tools && exp.tools.length > 0 && (
                          <div className="pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#85697A] dark:text-neutral-400">
                            <span className="text-[#85697A] dark:text-neutral-400 font-heading">Tools:</span>
                            {exp.tools.map((t, tIdx, arr) => (
                              <span key={tIdx} className="text-[#6B5261] dark:text-neutral-300">
                                {t}{tIdx < arr.length - 1 ? ' ·' : ''}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: DEVELOPMENT TRAJECTORY */}
        <section className="space-y-6 pt-4 border-t border-[#E4D0D9] dark:border-[#222222]">
          <PullUpSection duration={700} distance={28}>
            <div>
              <span className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400 block">
                CHRONOLOGY
              </span>
              <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1">
                Development Over Time
              </h2>
            </div>
          </PullUpSection>

          <div className="relative border-l-2 border-[#E4D0D9] dark:border-[#222222] ml-2 sm:ml-4 pl-5 sm:pl-8 space-y-6">
            {trajectoryMilestones.map((milestone, idx) => (
              <div key={idx} className="relative group space-y-1.5">
                <div
                  className="absolute -left-[27px] sm:-left-[39px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#D9BFCC] dark:bg-[#333333] border-2 border-[#F8F2EF] dark:border-[#0C0C0C]"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#85697A] dark:text-neutral-400">
                  <span className="tabular-nums text-[#4A3540] dark:text-white font-medium">{milestone.period}</span>
                  {milestone.organization && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#6B5261] dark:text-neutral-300 font-heading">{milestone.organization}</span>
                    </>
                  )}
                </div>
                <h3 className="text-base font-heading dark:font-sans font-bold text-[#4A3540] dark:text-white">
                  {milestone.title}
                </h3>
                <p className="text-xs sm:text-sm font-heading dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                  {milestone.summary}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
