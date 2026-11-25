import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, FileText, ArrowUpRight, ArrowRight } from 'lucide-react';
import { trajectoryMilestones } from '../data/trajectory';
import { experienceData } from '../data/experience';
import { PullUpSection } from '../components/PullUpSection';
import {
  OrnamentalDivider,
  BotanicalSprig,
  CornerFlourishes,
  ScallopedLabelButton
} from '../components/VintageOrnaments';
import { RESUME_URL } from '../data/links';

const disciplinaryPillars = [
  {
    code: 'I.',
    title: 'Technical Product/Project Management',
    body: 'I define MVP scope, author comprehensive PRD/FRD/TRD documentation, break requirements into screen-specific tickets with Gherkin acceptance criteria, and coordinate cross-functional squads through design reviews, staging QA, and releases.'
  },
  {
    code: 'II.',
    title: 'Business Analysis & Operations',
    body: 'I examine how operational systems run, uncover root causes of data inaccuracy, map As-Is/To-Be BPMN workflows, author audit-ready BRDs and SOPs, establish RACI governance, and design inventory and reconciliation controls.'
  },
  {
    code: 'III.',
    title: 'Software Engineering & Systems',
    body: 'I build interactive frontend products and use AI models and AI-assisted coding tools to develop full-stack prototypes. I work with entity-relationship schemas, REST API contracts, authentication flows, state management, and frontend/backend integration to translate product requirements into functional applications. I work with AI tools, structured JSON prompt architectures, and autonomous coding agents to support technical and data-related workflows.'
  },
  {
    code: 'IV.',
    title: 'AI & Data Workflows',
    body: 'My data work includes extracting, cleaning, reconciling, and structuring inconsistent records using Python, SQL, and spreadsheets, alongside data analysis, exploratory analysis, and investigating patterns in datasets.'
  }
];

export const AboutPage: React.FC = () => {
  return (
    <div className="py-10 md:py-16 text-[#4B3021]">
      <div className="max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* SECTION A: INTRODUCTION */}
        <PullUpSection duration={650} distance={24}>
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 font-archive text-[11px] tracking-[0.12em] uppercase text-[#762F32]">
                <BotanicalSprig className="w-4 h-4" />
                <span>Prefatory Discourse · Archival Note</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#362015] leading-[1.08]">
                On method &amp; inquiry.
              </h1>
              <div className="space-y-4 font-editorial text-[15px] sm:text-base text-[#4B3021] leading-relaxed">
                <p className="editorial-dropcap">
                  I am a Technical Product/Project Manager and Business Analyst with hands-on experience in product definition, technical specifications, workflow design, delivery coordination, and quality assurance.
                </p>
                <p>
                  My work often sits directly between business needs, product design, and engineering implementation. I am comfortable working through how a product should behave, documenting its requirements, defining system and workflow constraints, breaking work into engineering tasks, reviewing implementations against specifications, and coordinating the resolution of gaps.
                </p>
                <p>
                  With a Computer Science academic background and hands-on experience building software tools, I draw upon Python, SQL, and engineering principles to understand technical constraints without claiming to personally implement systems that were built by engineering teams. I move between these perspectives: understanding the business need, defining what must change, and translating the solution into clear, executable engineering direction.
                </p>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <ScallopedLabelButton
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  title="Peruse or download official Curriculum Vitae on Google Drive"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Curriculum Vitae</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </ScallopedLabelButton>

                <Link to="/experience" className="btn-outline-ink">
                  <span>Inspect Chronicle</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Archival Particulars Dossier Card (Bias-Free, No Portrait) */}
            <aside className="lg:col-span-4">
              <div className="relative paper-directory p-6 space-y-4">
                <CornerFlourishes className="text-[#4B3021]/30" />
                <div className="flex items-center justify-between border-b border-dotted border-[#4B3021]/30 pb-2.5">
                  <span className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#762F32]">
                    Archival Particulars
                  </span>
                  <span className="font-archive text-[10px] tracking-[0.08em] text-[#6C4D35]">
                    Folio I
                  </span>
                </div>

                <dl className="space-y-3 text-sm">
                  <div className="space-y-0.5">
                    <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
                      Designation
                    </dt>
                    <dd className="font-display text-[15px] text-[#362015] leading-snug">
                      Technical Product/Project Manager &amp; Business Analyst
                    </dd>
                  </div>

                  <div className="pt-2.5 border-t border-dotted border-[#4B3021]/24 space-y-0.5">
                    <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
                      Scholastic Foundation
                    </dt>
                    <dd className="font-editorial text-sm text-[#4B3021]">
                      B.Sc. Computer Science · Lagos State University (LASU)
                    </dd>
                  </div>

                  <div className="pt-2.5 border-t border-dotted border-[#4B3021]/24 space-y-0.5">
                    <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
                      Principal Instruments
                    </dt>
                    <dd className="font-editorial text-sm text-[#4B3021]">
                      PRD/FRD/TRD, BPMN, ER Schemas, Python, SQL, Jira &amp; Staging QA
                    </dd>
                  </div>

                  <div className="pt-2.5 border-t border-dotted border-[#4B3021]/24 flex items-baseline justify-between gap-2">
                    <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
                      Provenance
                    </dt>
                    <dd className="font-editorial italic text-sm text-[#5E5B40]">
                      Lagos · Remote Worldwide
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </section>
        </PullUpSection>

        <OrnamentalDivider variant="floral" />

        {/* SECTION B: WHAT I BRING */}
        <section className="space-y-6">
          <PullUpSection duration={600} distance={20}>
            <div className="flex items-center gap-2.5">
              <BotanicalSprig className="w-5 h-5" />
              <div>
                <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#6C4D35]">
                  Four Pillars of Craft
                </div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#362015]">
                  What I Bring
                </h2>
              </div>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {disciplinaryPillars.map((pillar, idx) => (
              <PullUpSection key={pillar.code} delay={idx * 60} duration={650} distance={20} className="h-full">
                <div className="h-full paper-catalogue p-5 sm:p-6 space-y-2.5">
                  <div className="flex items-baseline gap-2.5 pb-2 border-b border-dotted border-[rgba(75,48,33,0.28)]">
                    <span className="font-archive text-xs text-[#762F32] tracking-wider">
                      {pillar.code}
                    </span>
                    <h3 className="font-display text-lg text-[#362015]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="font-editorial text-sm text-[#4B3021] leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              </PullUpSection>
            ))}
          </div>
        </section>

        <OrnamentalDivider variant="fleuron" />

        {/* SECTION C: EXPERIENCE REGISTER */}
        <section className="space-y-6">
          <PullUpSection duration={600} distance={20}>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#6C4D35]">
                  Chronicle of Service
                </div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#362015] mt-0.5">
                  Experience
                </h2>
              </div>
              <Link to="/experience" className="btn-outline-ink text-xs">
                <span>Inspect Interactive Ledger</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </PullUpSection>

          <div className="space-y-5">
            {experienceData.map((exp, idx) => (
              <PullUpSection key={exp.company} delay={idx * 50} duration={650} distance={22}>
                <article className="paper-catalogue p-5 sm:p-7 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-3 border-b border-dotted border-[rgba(75,48,33,0.28)]">
                    <div>
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span className="font-archive text-xs text-[#762F32]">0{idx + 1}.</span>
                        <h3 className="font-display text-xl text-[#362015]">
                          {exp.company}
                        </h3>
                        {exp.website && (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-archive text-[11px] text-[#6C4D35] hover:text-[#762F32] transition-colors"
                          >
                            <span>{exp.website.replace('https://', '')}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <div className="font-editorial italic text-sm sm:text-[15px] text-[#762F32] mt-0.5">
                        {exp.role}
                      </div>
                    </div>
                    <div className="font-archive text-[11px] text-[#6C4D35] sm:text-right shrink-0">
                      <div className="text-[#362015]">{exp.period}</div>
                      <div>
                        {exp.arrangement}
                        {exp.location ? ` · ${exp.location}` : ''}
                      </div>
                    </div>
                  </div>

                  <p className="font-editorial text-sm text-[#4B3021] leading-relaxed max-w-4xl">
                    {exp.summary}
                  </p>

                  <div className="space-y-1.5">
                    <span className="font-archive text-[10px] tracking-[0.11em] uppercase text-[#762F32] block">
                      Core Responsibilities &amp; Delivery
                    </span>
                    <ul className="space-y-1 font-editorial text-sm text-[#4B3021] pl-4 list-disc marker:text-[#762F32]">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="leading-relaxed">
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {exp.workstreams && exp.workstreams.length > 0 && (
                    <div className="pt-2 space-y-2.5">
                      <span className="font-archive text-[10px] tracking-[0.11em] uppercase text-[#6C4D35] block">
                        Workstreams &amp; Assigned Products
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {exp.workstreams.map((ws, wIdx) => (
                          <div key={wIdx} className="paper-inset p-3.5 space-y-1.5">
                            <div className="flex items-baseline justify-between gap-2">
                              <h4 className="font-display text-sm text-[#362015]">
                                {ws.title}
                              </h4>
                              <span className="font-archive text-[10px] uppercase tracking-wider text-[#6C4D35] shrink-0">
                                {ws.type}
                              </span>
                            </div>
                            <p className="font-editorial text-xs text-[#4B3021] leading-relaxed">
                              {ws.summary}
                            </p>
                            {ws.contributions && (
                              <ul className="mt-1 space-y-0.5 font-editorial text-xs text-[#4B3021] pl-3.5 list-disc marker:text-[#6C4D35]">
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
                    <div className="pt-2 space-y-1">
                      <span className="font-archive text-[10px] tracking-[0.11em] uppercase text-[#5E5B40] block">
                        Recorded Outcomes
                      </span>
                      <ul className="space-y-1 font-editorial text-sm text-[#362015] pl-4 list-disc marker:text-[#5E5B40]">
                        {exp.outcomes.map((out, oIdx) => (
                          <li key={oIdx} className="leading-relaxed">
                            {out}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.tools && exp.tools.length > 0 && (
                    <div className="pt-2 border-t border-dotted border-[rgba(75,48,33,0.22)] font-archive text-[11px] text-[#6C4D35]">
                      <span className="uppercase tracking-wider text-[#762F32] mr-2">Tools:</span>
                      <span>{exp.tools.join(' · ')}</span>
                    </div>
                  )}
                </article>
              </PullUpSection>
            ))}
          </div>
        </section>

        <OrnamentalDivider variant="double" />

        {/* SECTION D: PROFESSIONAL TRAJECTORY */}
        <section className="space-y-6">
          <PullUpSection duration={600} distance={20}>
            <div className="space-y-1">
              <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#6C4D35]">
                Course of Study &amp; Service
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-[#362015]">
                The Path Here.
              </h2>
              <p className="font-editorial text-sm text-[#6C4D35] max-w-2xl">
                How my practice across business analysis, technical product/project management, systems thinking, and software engineering has matured over time.
              </p>
            </div>
          </PullUpSection>

          <div className="relative border-l border-dashed border-[rgba(75,48,33,0.36)] ml-2 sm:ml-3 pl-6 sm:pl-8 space-y-8">
            {trajectoryMilestones.map((milestone, idx) => (
              <PullUpSection key={idx} delay={idx * 50} duration={650} distance={20}>
                <div className="relative space-y-1.5">
                  <span
                    className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rotate-45 border border-[#762F32] bg-[#EFE1C6]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center gap-2 font-archive text-[11px] text-[#6C4D35]">
                    <span className="tabular-nums text-[#762F32]">{milestone.period}</span>
                    {milestone.organization && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#4B3021]">{milestone.organization}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-lg text-[#362015]">
                    {milestone.title}
                  </h3>

                  <p className="font-editorial text-sm text-[#4B3021] leading-relaxed max-w-3xl">
                    {milestone.summary}
                  </p>

                  {milestone.learnings && milestone.learnings.length > 0 && (
                    <ul className="mt-1.5 space-y-1 font-editorial text-xs text-[#6C4D35] pl-4 list-disc marker:text-[rgba(75,48,33,0.4)]">
                      {milestone.learnings.map((learning, lIdx) => (
                        <li key={lIdx} className="leading-relaxed">
                          {learning}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </PullUpSection>
            ))}
          </div>
        </section>

        <OrnamentalDivider variant="floral" />

        {/* SECTION E: PRESENT PURSUITS */}
        <PullUpSection duration={650} distance={24}>
          <section className="space-y-6">
            <div>
              <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#6C4D35]">
                Present Pursuits
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-[#362015] mt-0.5">
                Current Focus
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative paper-directory p-6 space-y-2.5">
                <CornerFlourishes className="text-[#4B3021]/28" />
                <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#762F32] border-b border-dotted border-[rgba(75,48,33,0.24)] pb-2">
                  01 · In Construction
                </div>
                <p className="font-editorial text-sm text-[#362015] leading-relaxed">
                  Working on product ideas, software builds, data intensive products and practical implementation.
                </p>
                <p className="font-editorial text-xs text-[#6C4D35] leading-relaxed">
                  Developing AcadHub and Threadline, preparing SkillSift for launch, and exploring merchant interaction models through working prototypes like PriceX.
                </p>
              </div>

              <div className="relative paper-catalogue paper-layered p-6 space-y-2.5">
                <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#762F32] border-b border-dotted border-[rgba(75,48,33,0.24)] pb-2">
                  02 · In Study
                </div>
                <p className="font-editorial text-sm text-[#362015] leading-relaxed">
                  Deepening technical skills in Python, SQL, database systems, and data engineering fundamentals alongside Computer Science degree studies at LASU.
                </p>
              </div>

              <div className="relative paper-dossier p-6 space-y-2.5">
                <div className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#762F32] border-b border-dotted border-[rgba(75,48,33,0.24)] pb-2">
                  03 · In Inquiry
                </div>
                <p className="font-editorial text-sm text-[#362015] leading-relaxed">
                  The intersection of systems thinking, software engineering, AI workflows, and empirical data validation in complex multi-stakeholder operations.
                </p>
              </div>
            </div>
          </section>
        </PullUpSection>

        <OrnamentalDivider variant="fleuron" />

        {/* Closing Correspondence Note */}
        <PullUpSection duration={600} distance={18}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="font-editorial italic text-base text-[#362015]">
                Should you wish to confer upon a venture or mandate—
              </p>
              <div className="flex flex-wrap gap-5 font-archive text-[11px] text-[#6C4D35]">
                <Link to="/skills-tools" className="archive-link">
                  Compendium of Skills &amp; Instruments
                </Link>
                <Link to="/education-recognition" className="archive-link">
                  Scholastic Record &amp; Distinctions
                </Link>
              </div>
            </div>
            <ScallopedLabelButton to="/contact">
              <span>Dispatch Correspondence</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </ScallopedLabelButton>
          </div>
        </PullUpSection>
      </div>
    </div>
  );
};
