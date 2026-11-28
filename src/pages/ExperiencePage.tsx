import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ExternalLink,
  ChevronDown,
  ArrowRight
} from 'lucide-react';
import { experienceData } from '../data/experience';
import { PullUpSection } from '../components/PullUpSection';
import {
  OrnamentalDivider,
  BotanicalSprig,
  CornerFlourishes
} from '../components/VintageOrnaments';

interface Pillar {
  id: string;
  numeral: string;
  title: string;
  teaser: string;
  fullText: string[];
}

const pillars: Pillar[] = [
  {
    id: 'tpm',
    numeral: 'I',
    title: 'Technical Product/Project Management',
    teaser: 'MVP scoping, PRD/FRD/TRD specs, screen-level acceptance criteria & squad release coordination.',
    fullText: [
      'I define MVP scope, author comprehensive PRD/FRD/TRD documentation, and break requirements into screen-specific tickets with Gherkin acceptance criteria.',
      'I coordinate cross-functional squads through design reviews, staging QA, and iterative production releases.',
      'Experienced in backlog grooming, dependency mapping, technical sprint planning, and unblocking engineering deliverables.'
    ]
  },
  {
    id: 'ba',
    numeral: 'II',
    title: 'Business Analysis & Operations',
    teaser: 'As-Is/To-Be BPMN workflows, audit-ready BRDs, RACI governance & reconciliation controls.',
    fullText: [
      'I examine how operational systems run, uncover root causes of data inaccuracy, and map As-Is/To-Be BPMN workflows.',
      'Author audit-ready BRDs and SOPs, establish RACI governance, and design inventory and reconciliation controls.',
      'Translate fuzzy stakeholder requests into verifiable technical acceptance criteria and operational metrics.'
    ]
  },
  {
    id: 'data',
    numeral: 'III',
    title: 'AI & Data Workflows',
    teaser: 'Extracting, cleaning, reconciling inconsistent records via Python, SQL, and data analysis.',
    fullText: [
      'My data work includes extracting, cleaning, reconciling, and structuring inconsistent records using Python, SQL, and spreadsheets.',
      'Conduct exploratory analysis, investigate patterns across multi-table datasets, and evaluate pipeline accuracy.',
      'Build reproducible data scripts to audit transactional integrity and system metrics.'
    ]
  }
];

export const ExperiencePage: React.FC = () => {
  const [openPillars, setOpenPillars] = useState<Record<string, boolean>>({});
  const [openExps, setOpenExps] = useState<Record<string, boolean>>({
    [experienceData[0]?.company ?? '']: true
  });

  const togglePillar = (id: string) => {
    setOpenPillars((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExp = (company: string) => {
    setOpenExps((prev) => ({ ...prev, [company]: !prev[company] }));
  };

  return (
    <div className="py-10 md:py-16 text-[#4B3021]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12 sm:space-y-14">
        {/* Header */}
        <PullUpSection duration={650} distance={24}>
          <div className="max-w-4xl space-y-3.5">
            <div className="inline-flex items-center gap-2 font-archive text-[11px] tracking-[0.12em] uppercase text-[#762F32]">
              <BotanicalSprig className="w-4 h-4" />
              <span>Folio III · Professional Record</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#362015] leading-[1.08]">
              Experience &amp; Impact
            </h1>
            <div className="space-y-3 font-editorial text-[15px] sm:text-base text-[#4B3021] leading-relaxed">
              <p>
                My experience spans technical product management, product development, business analysis and project delivery across SaaS, e-commerce, consumer technology, talent technology, energy and business operations.
              </p>
              <p>
                I have owned product areas, led multidisciplinary teams, managed junior product managers and worked with founders, executives and cross-functional teams to move products and business initiatives from definition to delivery. My work has involved both the commercial questions behind a product and the technical and operational decisions required to make it work.
              </p>
              <p>
                This is a record of the products, teams and business problems I have worked on, and the outcomes of that work.
              </p>
            </div>
          </div>
        </PullUpSection>

        <OrnamentalDivider variant="floral" />

        {/* SECTION 1: CORE DOMAINS */}
        <section className="space-y-5">
          <PullUpSection duration={600} distance={20}>
            <div className="flex items-baseline justify-between">
              <div>
                <span className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#6C4D35] block">
                  Domains of Craft
                </span>
                <h2 className="font-display text-2xl text-[#362015] mt-0.5">
                  What I Bring
                </h2>
              </div>
              <span className="font-editorial italic text-xs text-[#6C4D35] hidden sm:inline">
                Select any folio to peruse notes
              </span>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pillars.map((pillar) => {
              const expanded = !!openPillars[pillar.id];
              return (
                <div
                  role="button"
                  tabIndex={0}
                  key={pillar.id}
                  onClick={() => {
                    if (window.getSelection()?.toString()) return;
                    togglePillar(pillar.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      togglePillar(pillar.id);
                    }
                  }}
                  aria-expanded={expanded}
                  className={`relative paper-catalogue paper-layered text-left p-5 flex flex-col justify-between transition-all duration-200 cursor-pointer select-text ${
                    expanded
                      ? 'ring-1 ring-[#762F32]/50'
                      : 'hover:-translate-y-0.5'
                  }`}
                >
                  <div className="space-y-2.5 w-full">
                    <div className="flex items-center justify-between border-b border-dotted border-[rgba(75,48,33,0.26)] pb-2">
                      <span className="font-archive text-xs tracking-widest text-[#762F32]">
                        {pillar.numeral}.
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#6C4D35] transition-transform duration-300 ${
                          expanded ? 'rotate-180 text-[#762F32]' : 'rotate-0'
                        }`}
                      />
                    </div>

                    <h3 className="font-display text-base text-[#362015] leading-snug">
                      {pillar.title}
                    </h3>

                    <p className="font-editorial text-xs text-[#6C4D35] leading-relaxed">
                      {pillar.teaser}
                    </p>

                    <div
                      className={`hover-expand-grid ${
                        expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-3 mt-2.5 border-t border-dotted border-[rgba(75,48,33,0.26)] space-y-2">
                          {pillar.fullText.map((paragraph, pIdx) => (
                            <p key={pIdx} className="font-editorial text-xs text-[#4B3021] leading-relaxed">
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

        <OrnamentalDivider variant="fleuron" />

        {/* SECTION 2: PROFESSIONAL EXPERIENCE LEDGER */}
        <section className="space-y-5">
          <PullUpSection duration={600} distance={20}>
            <div className="flex items-baseline justify-between">
              <div>
                <span className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#6C4D35] block">
                  Appointments &amp; Mandates
                </span>
                <h2 className="font-display text-2xl text-[#362015] mt-0.5">
                  Professional Record
                </h2>
              </div>
              <span className="archive-stamp-olive text-[10px] hidden sm:inline-flex">
                {experienceData.length} Recorded Appointments
              </span>
            </div>
          </PullUpSection>

          <div className="space-y-4">
            {experienceData.map((exp, idx) => {
              const expanded = !!openExps[exp.company];
              return (
                <article
                  key={exp.company}
                  className={`relative paper-directory transition-all duration-200 ${
                    expanded ? 'ring-1 ring-[rgba(75,48,33,0.34)]' : ''
                  }`}
                >
                  <CornerFlourishes className="text-[#4B3021]/25" />

                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={expanded}
                    onClick={() => {
                      if (window.getSelection()?.toString()) return;
                      toggleExp(exp.company);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleExp(exp.company);
                      }
                    }}
                    className="p-5 sm:p-6 cursor-pointer select-text"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-dotted border-[rgba(75,48,33,0.26)] pb-3.5">
                      <div>
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <span className="font-archive text-[11px] text-[#762F32]">
                            0{idx + 1}.
                          </span>
                          <h3 className="font-display text-lg sm:text-xl text-[#362015]">
                            {exp.company}
                          </h3>
                          {exp.website && (
                            <a
                              href={exp.website}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 font-archive text-[11px] text-[#6C4D35] hover:text-[#762F32] transition-colors"
                            >
                              <span>{exp.website.replace('https://', '')}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <div className="font-editorial italic text-sm text-[#762F32] mt-0.5">
                          {exp.role}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="font-archive text-[11px] text-[#6C4D35] sm:text-right">
                          <div className="text-[#362015] tabular-nums">{exp.period}</div>
                          {(exp.arrangement || exp.location) && (
                            <div>
                              {exp.arrangement}
                              {exp.arrangement && exp.location ? ' · ' : ''}
                              {exp.location ?? ''}
                            </div>
                          )}
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#6C4D35] shrink-0 transition-transform duration-300 ${
                            expanded ? 'rotate-180 text-[#762F32]' : 'rotate-0'
                          }`}
                        />
                      </div>
                    </div>

                    <p className="font-editorial text-sm text-[#4B3021] leading-relaxed pt-3">
                      {exp.summary}
                    </p>
                  </div>

                  {/* Expanded Record Details */}
                  <div
                    className={`hover-expand-grid ${
                      expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-[rgba(75,48,33,0.18)] space-y-5 bg-[rgba(217,197,164,0.2)] rounded-b-[14px]">
                        {exp.responsibilities.length > 0 && (
                          <div className="space-y-2">
                            <span className="font-archive text-[10px] tracking-[0.11em] uppercase text-[#762F32] block">
                              Core Responsibilities &amp; Delivery
                            </span>
                            <ul className="space-y-1.5 font-editorial text-sm text-[#4B3021] pl-4 list-disc marker:text-[#762F32]">
                              {exp.responsibilities.map((resp, rIdx) => (
                                <li key={rIdx} className="leading-relaxed">
                                  {resp}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {exp.workstreams && exp.workstreams.length > 0 && (
                          <div className="space-y-3 pt-1">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                              {exp.workstreams.map((ws, wIdx) => (
                                <div key={wIdx} className="paper-catalogue p-4 sm:p-5 space-y-2.5">
                                  <div className="flex items-baseline justify-between gap-2 border-b border-dotted border-[rgba(75,48,33,0.24)] pb-2">
                                    <h4 className="font-display text-base text-[#362015]">
                                      {ws.title}{' '}
                                      <span className="font-editorial font-normal text-sm text-[#6C4D35]">
                                        | {ws.type}
                                      </span>
                                    </h4>
                                  </div>
                                  {ws.summary && (
                                    <p className="font-editorial text-sm text-[#362015] leading-relaxed">
                                      {ws.summary}
                                    </p>
                                  )}
                                  {ws.contributions && ws.contributions.length > 0 && (
                                    <ul className="space-y-1.5 font-editorial text-sm text-[#4B3021] pl-4 list-disc marker:text-[#762F32]">
                                      {ws.contributions.map((c, cIdx) => (
                                        <li key={cIdx} className="leading-relaxed">
                                          {c}
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {exp.outcomes && exp.outcomes.length > 0 && (
                          <div className="space-y-1.5 pt-1">
                            <span className="font-archive text-[10px] tracking-[0.11em] uppercase text-[#5E5B40] block">
                              Recorded Outcomes
                            </span>
                            <ul className="space-y-1 font-editorial text-sm text-[#362015] pl-4 list-disc marker:text-[#5E5B40]">
                              {exp.outcomes.map((out, oIdx) => (
                                <li key={oIdx}>{out}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {exp.tools && exp.tools.length > 0 && (
                          <div className="pt-2 border-t border-dotted border-[rgba(75,48,33,0.22)] font-archive text-[11px] text-[#6C4D35]">
                            <span className="uppercase tracking-wider text-[#762F32] mr-2">
                              Tools:
                            </span>
                            <span>{exp.tools.join(' · ')}</span>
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

        <OrnamentalDivider variant="fleuron" />

        {/* Closing Note & Archive Cross-links */}
        <div className="space-y-5">
          <p className="font-editorial italic text-sm text-[#6C4D35]">
            Education and professional development are documented separately.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-5 font-editorial italic text-sm">
              <Link to="/skills-tools" className="archive-link text-[#4B3021]">
                Compendium of Skills &amp; Instruments →
              </Link>
              <Link to="/education-recognition" className="archive-link text-[#4B3021]">
                Scholastic Record &amp; Distinctions →
              </Link>
            </div>
            <Link to="/projects" className="btn-outline-ink">
              <span>Examine Selected Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
