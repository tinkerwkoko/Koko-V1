import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  FileCheck2,
  Terminal,
  Briefcase,
  Building2,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { trajectoryMilestones } from '../data/trajectory';
import { experienceData } from '../data/experience';
import { PullUpSection } from '../components/PullUpSection';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 md:py-20 bg-black text-white min-h-screen">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* SECTION A: INTRODUCTION */}
        <PullUpSection duration={750} distance={36}>
          <section className="space-y-6 border-b border-[#1C1C1C] pb-12">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              PHILOSOPHY & PERSPECTIVE
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              How I think about problems.
            </h1>
            <div className="space-y-4 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-4xl">
              <p>
                I am a Technical Product Manager and Business Analyst with hands-on experience in product definition, technical specifications, workflow design, engineering coordination, and quality assurance.
              </p>
              <p>
                My work often sits directly between business needs, product design, and engineering implementation. I am comfortable working through how a product should behave, documenting its requirements, defining system and workflow constraints, breaking work into engineering tasks, reviewing implementations against specifications, and coordinating the resolution of gaps.
              </p>
              <p>
                With a Computer Science academic background and hands-on experience building software tools, I draw upon Python, SQL, and engineering principles to understand technical constraints without claiming to personally implement systems that were built by engineering teams. I move between these perspectives: understanding the business need, defining what must change, and translating the solution into clear, executable engineering direction.
              </p>
            </div>
          </section>
        </PullUpSection>

        {/* SECTION B: WHAT I BRING */}
        <section className="space-y-8">
          <PullUpSection duration={700} distance={28}>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                DISCIPLINARY PILLARS
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                What I bring
              </h2>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <PullUpSection delay={0} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-3 hover:border-[#2C2C2C] transition-colors">
                <div className="mb-2">
                  <Compass className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  Technical Product Management
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  I define MVP scope, author comprehensive PRD/FRD/TRD documentation, break requirements into screen-specific tickets with Gherkin acceptance criteria, and coordinate cross-functional squads through design reviews, staging QA, and releases.
                </p>
              </div>
            </PullUpSection>

            <PullUpSection delay={80} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-3 hover:border-[#2C2C2C] transition-colors">
                <div className="mb-2">
                  <FileCheck2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  Business Analysis & Operations
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  I examine how operational systems run, uncover root causes of data inaccuracy, map As-Is/To-Be BPMN workflows, author audit-ready BRDs and SOPs, establish RACI governance, and design inventory and reconciliation controls.
                </p>
              </div>
            </PullUpSection>

            <PullUpSection delay={160} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-3 hover:border-[#2C2C2C] transition-colors">
                <div className="mb-2">
                  <Terminal className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  Software Engineering & Systems
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  I build interactive frontend products and use AI models and AI-assisted coding tools to develop full-stack prototypes. I work with entity-relationship schemas, REST API contracts, authentication flows, state management, and frontend/backend integration to translate product requirements into functional applications. I work with AI tools, structured JSON prompt architectures, and autonomous coding agents to support technical and data-related workflows.
                </p>
              </div>
            </PullUpSection>

            <PullUpSection delay={240} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-3 hover:border-[#2C2C2C] transition-colors">
                <div className="mb-2">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  AI & Data Workflows
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  My data work includes extracting, cleaning, reconciling, and structuring inconsistent records using Python, SQL, and spreadsheets, alongside data analysis, exploratory analysis, and investigating patterns in datasets.
                </p>
              </div>
            </PullUpSection>
          </div>
        </section>

        {/* SECTION C: EXPERIENCE */}
        <section className="space-y-8">
          <PullUpSection duration={700} distance={28}>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                Experience
              </h2>
            </div>
          </PullUpSection>

          <div className="space-y-6">
            {experienceData.map((exp, idx) => (
              <PullUpSection key={exp.company} delay={idx * 80} duration={750} distance={32}>
                <article className="p-6 sm:p-7 bg-[#0A0A0A] border border-[#1C1C1C] rounded-lg space-y-4 hover:border-[#2C2C2C] transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-[#1C1C1C] pb-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Building2 className="w-4 h-4 text-neutral-400" />
                        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                          {exp.company}
                        </h3>
                        {exp.website && (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono text-neutral-400 hover:text-white transition-colors ml-1"
                          >
                            <span>{exp.website.replace('https://', '')}</span>
                            <ExternalLink className="w-3 h-3 text-neutral-500" />
                          </a>
                        )}
                      </div>
                      <div className="text-sm font-medium text-neutral-300 mt-0.5">
                        {exp.role}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-neutral-400 sm:text-right mt-1 sm:mt-0">
                      <div className="text-white font-medium">{exp.period}</div>
                      <div className="text-neutral-500">
                        {exp.arrangement}
                        {exp.location ? ` · ${exp.location}` : ''}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Core Responsibilities */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 block">
                      Core Responsibilities & Delivery
                    </span>
                    <ul className="space-y-1.5 text-xs text-neutral-300 pl-4 list-disc marker:text-neutral-600">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="leading-relaxed">
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Nested Workstreams if any (Emerj, Ahonsi, Davetech) */}
                  {exp.workstreams && exp.workstreams.length > 0 && (
                    <div className="pt-3 border-t border-[#1C1C1C] space-y-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 block">
                        Workstreams & Assigned Products
                      </span>
                      <div className="space-y-3">
                        {exp.workstreams.map((ws, wIdx) => (
                          <div
                            key={wIdx}
                            className="p-3.5 bg-[#121212] border border-[#1F1F1F] rounded space-y-1.5"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                              <h4 className="text-xs sm:text-sm font-semibold text-white">
                                {ws.title}
                              </h4>
                              <span className="text-[10px] font-mono text-neutral-400">
                                {ws.type}
                              </span>
                            </div>
                            <p className="text-xs text-neutral-400 leading-relaxed">
                              {ws.summary}
                            </p>
                            {ws.contributions && (
                              <ul className="mt-1.5 space-y-1 text-xs text-neutral-300 pl-3 list-disc marker:text-neutral-600">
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

                  {/* Outcomes if any */}
                  {exp.outcomes && exp.outcomes.length > 0 && (
                    <div className="pt-3 border-t border-[#1C1C1C] space-y-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 block">
                        Recorded Outcomes
                      </span>
                      <ul className="space-y-1 text-xs text-neutral-300 pl-4 list-disc marker:text-white">
                        {exp.outcomes.map((out, oIdx) => (
                          <li key={oIdx} className="leading-relaxed">
                            {out}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tools */}
                  {exp.tools && (
                    <div className="pt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-neutral-400">
                      <span className="text-neutral-500">Tools:</span>
                      {exp.tools.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 bg-[#141414] border border-[#222222] rounded text-neutral-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </PullUpSection>
            ))}
          </div>
        </section>

        {/* SECTION D: PROFESSIONAL TRAJECTORY */}
        <section className="space-y-8">
          <PullUpSection duration={700} distance={28}>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                DEVELOPMENT OVER TIME
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                The path here.
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 mt-1">
                How my work across business analysis, technical product management, systems thinking, and software engineering has developed over time.
              </p>
            </div>
          </PullUpSection>

          <div className="relative border-l border-[#222222] ml-2 sm:ml-4 pl-5 sm:pl-8 space-y-8 sm:space-y-10">
            {trajectoryMilestones.map((milestone, idx) => (
              <PullUpSection key={idx} delay={idx * 80} duration={700} distance={30}>
                <div className="relative group">
                  {/* Node indicator centered directly on border */}
                  <div
                    className="absolute -left-[25.5px] sm:-left-[37.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#333333] border-2 border-black group-hover:bg-white transition-colors"
                    aria-hidden="true"
                  />

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-400">
                      <span className="tabular-nums text-white font-medium">{milestone.period}</span>
                      {milestone.organization && (
                        <>
                          <span aria-hidden="true" className="text-neutral-600">·</span>
                          <span className="text-neutral-300">{milestone.organization}</span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-white">
                      {milestone.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      {milestone.summary}
                    </p>

                    {milestone.learnings && milestone.learnings.length > 0 && (
                      <ul className="mt-2 space-y-1 text-xs text-neutral-400 pl-4 list-disc marker:text-neutral-600">
                        {milestone.learnings.map((learning, lIdx) => (
                          <li key={lIdx} className="leading-relaxed">
                            {learning}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </PullUpSection>
            ))}
          </div>
        </section>

        {/* SECTION E: CURRENT FOCUS */}
        <PullUpSection duration={750} distance={36}>
          <section className="space-y-6 pt-4 border-t border-[#1C1C1C]">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                ACTIVE PURSUITS
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                Current focus
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-white block">
                  Building
                </span>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Working on product ideas, software builds, data intensive products and practical implementation.
                </p>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  Finalising launch preparation for SkillSift and exploring merchant interaction models through working prototypes like PriceX.
                </p>
              </div>

              <div className="p-5 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-white block">
                  Learning
                </span>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Deepening technical skills in Python, SQL, database systems, and data engineering fundamentals alongside Computer Science degree studies at LASU.
                </p>
              </div>

              <div className="p-5 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-white block">
                  Exploring
                </span>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  The intersection of systems thinking, software engineering, AI workflows, and empirical data validation in complex multi-stakeholder operations.
                </p>
              </div>
            </div>
          </section>
        </PullUpSection>

        {/* Contact CTA */}
        <PullUpSection duration={650} distance={20}>
          <div className="pt-8 border-t border-[#1C1C1C] flex items-center justify-between flex-wrap gap-4">
            <span className="text-xs text-neutral-400">
              Ready to collaborate or discuss an opportunity?
            </span>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-neutral-300 underline underline-offset-4 transition-colors"
            >
              <span>Let's talk →</span>
            </Link>
          </div>
        </PullUpSection>
      </div>
    </div>
  );
};
