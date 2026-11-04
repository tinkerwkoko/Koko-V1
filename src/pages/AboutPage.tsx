import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  FileCheck2,
  Terminal,
  Briefcase,
  Building2,
  ChevronRight,
  ExternalLink,
  FileText,
  ArrowUpRight
} from 'lucide-react';
import { trajectoryMilestones } from '../data/trajectory';
import { experienceData } from '../data/experience';
import { PullUpSection } from '../components/PullUpSection';
import { RESUME_URL } from '../data/links';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 md:py-20 bg-[#F8F2EF] dark:bg-[#0C0C0C] text-[#4A3540] dark:text-neutral-100 min-h-screen transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* SECTION A: INTRODUCTION */}
        <PullUpSection duration={750} distance={36}>
          <section className="space-y-6 border-b border-[#E4D0D9] dark:border-[#1C1C1C] pb-12">
            <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
              PHILOSOPHY & PERSPECTIVE
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
              How I think about problems.
            </h1>
            <div className="space-y-4 text-base sm:text-lg font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed max-w-4xl">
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

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white bg-white dark:bg-[#141416] border border-[#E5E0DB] dark:border-[#262628] hover:bg-neutral-50 dark:hover:bg-[#1E1E22] rounded-lg transition-all shadow-xs cursor-pointer group"
                title="View / Download official CV on Google Drive"
              >
                <FileText className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
                <span>View Full CV / Resume (Drive)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
              </a>

              <Link
                to="/experience"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors"
              >
                <span>Explore Track Record</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </PullUpSection>

        {/* SECTION B: WHAT I BRING */}
        <section className="space-y-8">
          <PullUpSection duration={700} distance={28}>
            <div>
              <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                DISCIPLINARY PILLARS
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1">
                What I bring
              </h2>
            </div>
          </PullUpSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <PullUpSection delay={0} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded space-y-3 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_8px_30px_rgba(74,53,64,0.05)] hover:shadow-[0_14px_34px_rgba(74,53,64,0.09)] dark:shadow-none hover:-translate-y-1 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent dark:border-0 dark:mb-2 flex items-center justify-center bg-[#EADCE4] text-[#4A3540] dark:text-white mb-2">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                  Technical Product Management
                </h3>
                <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                  I define MVP scope, author comprehensive PRD/FRD/TRD documentation, break requirements into screen-specific tickets with Gherkin acceptance criteria, and coordinate cross-functional squads through design reviews, staging QA, and releases.
                </p>
              </div>
            </PullUpSection>

            <PullUpSection delay={80} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded space-y-3 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_8px_30px_rgba(74,53,64,0.05)] hover:shadow-[0_14px_34px_rgba(74,53,64,0.09)] dark:shadow-none hover:-translate-y-1 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent dark:border-0 dark:mb-2 flex items-center justify-center bg-[#F6DDD3] text-[#5A3528] dark:text-white mb-2">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                  Business Analysis & Operations
                </h3>
                <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                  I examine how operational systems run, uncover root causes of data inaccuracy, map As-Is/To-Be BPMN workflows, author audit-ready BRDs and SOPs, establish RACI governance, and design inventory and reconciliation controls.
                </p>
              </div>
            </PullUpSection>

            <PullUpSection delay={160} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded space-y-3 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_8px_30px_rgba(74,53,64,0.05)] hover:shadow-[0_14px_34px_rgba(74,53,64,0.09)] dark:shadow-none hover:-translate-y-1 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent dark:border-0 dark:mb-2 flex items-center justify-center bg-[#DFEAF7] text-[#264364] dark:text-white mb-2">
                  <Terminal className="w-5 h-5" />
                </div>
                <h3 className="text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                  Software Engineering & Systems
                </h3>
                <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                  I build interactive frontend products and use AI models and AI-assisted coding tools to develop full-stack prototypes. I work with entity-relationship schemas, REST API contracts, authentication flows, state management, and frontend/backend integration to translate product requirements into functional applications. I work with AI tools, structured JSON prompt architectures, and autonomous coding agents to support technical and data-related workflows.
                </p>
              </div>
            </PullUpSection>

            <PullUpSection delay={240} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded space-y-3 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_8px_30px_rgba(74,53,64,0.05)] hover:shadow-[0_14px_34px_rgba(74,53,64,0.09)] dark:shadow-none hover:-translate-y-1 transition-all duration-300">
                <div className="w-9 h-9 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent dark:border-0 dark:mb-2 flex items-center justify-center bg-[#D7EBE3] text-[#204B3B] dark:text-white mb-2">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                  AI & Data Workflows
                </h3>
                <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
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
              <h2 className="text-2xl sm:text-3xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1">
                Experience
              </h2>
            </div>
          </PullUpSection>

          <div className="space-y-6">
            {experienceData.map((exp, idx) => (
              <PullUpSection key={exp.company} delay={idx * 80} duration={750} distance={32}>
                <article className="p-6 sm:p-7 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded space-y-4 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_8px_30px_rgba(74,53,64,0.05)] hover:shadow-[0_14px_34px_rgba(74,53,64,0.09)] dark:shadow-none transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-[#EBDCE3] dark:border-[#1C1C1C] pb-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Building2 className="w-4 h-4 text-[#85697A] dark:text-neutral-400" />
                        <h3 className="text-lg sm:text-xl font-heading dark:font-sans font-bold text-[#4A3540] dark:text-white tracking-tight">
                          {exp.company}
                        </h3>
                        {exp.website && (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white transition-colors ml-1"
                          >
                            <span>{exp.website.replace('https://', '')}</span>
                            <ExternalLink className="w-3 h-3 text-[#85697A] dark:text-neutral-500" />
                          </a>
                        )}
                      </div>
                      <div className="text-sm font-heading dark:font-sans font-medium text-[#6B5261] dark:text-neutral-300 mt-0.5">
                        {exp.role}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-[#85697A] dark:text-neutral-400 sm:text-right mt-1 sm:mt-0">
                      <div className="text-[#4A3540] dark:text-white font-medium">{exp.period}</div>
                      <div className="text-[#85697A] dark:text-neutral-500">
                        {exp.arrangement}
                        {exp.location ? ` · ${exp.location}` : ''}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Core Responsibilities */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[11px] font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-500 block">
                      Core Responsibilities & Delivery
                    </span>
                    <ul className="space-y-1.5 text-xs sm:text-[13px] font-body dark:font-sans text-[#5C4652] dark:text-neutral-300 pl-4 list-disc marker:text-[#D9BFCC] dark:marker:text-neutral-600">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="leading-relaxed">
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Nested Workstreams if any (Emerj, Ahonsi, Davetech) */}
                  {exp.workstreams && exp.workstreams.length > 0 && (
                    <div className="pt-3 border-t border-[#EBDCE3] dark:border-[#1C1C1C] space-y-3">
                      <span className="text-[11px] font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-500 block">
                        Workstreams & Assigned Products
                      </span>
                      <div className="space-y-3">
                        {exp.workstreams.map((ws, wIdx) => (
                          <div
                            key={wIdx}
                            className="p-3.5 bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#1F1F1F] rounded-xl dark:rounded space-y-1.5"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                              <h4 className="text-xs sm:text-sm font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                                {ws.title}
                              </h4>
                              <span className="text-[10px] font-heading dark:font-mono text-[#85697A] dark:text-neutral-400">
                                {ws.type}
                              </span>
                            </div>
                            <p className="text-xs font-body dark:font-sans text-[#6B5261] dark:text-neutral-400 leading-relaxed">
                              {ws.summary}
                            </p>
                            {ws.contributions && (
                              <ul className="mt-1.5 space-y-1 text-xs font-body dark:font-sans text-[#5C4652] dark:text-neutral-300 pl-3 list-disc marker:text-[#D9BFCC] dark:marker:text-neutral-600">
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
                    <div className="pt-3 border-t border-[#EBDCE3] dark:border-[#1C1C1C] space-y-1.5">
                      <span className="text-[11px] font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-500 block">
                        Recorded Outcomes
                      </span>
                      <ul className="space-y-1 text-xs sm:text-[13px] font-body dark:font-sans text-[#4A3540] dark:text-neutral-300 pl-4 list-disc marker:text-[#6B4B5C] dark:marker:text-white">
                        {exp.outcomes.map((out, oIdx) => (
                          <li key={oIdx} className="leading-relaxed">
                            {out}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tools with soft pill tags */}
                  {exp.tools && (
                    <div className="pt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-heading dark:font-mono text-[#85697A] dark:text-neutral-400">
                      <span className="text-[#85697A] dark:text-neutral-500">Tools:</span>
                      {exp.tools.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-0.5 bg-[#F1E7E6] dark:bg-[#141414] border border-[#E4D0D9] dark:border-[#222222] rounded-full dark:rounded text-[#6B5261] dark:text-neutral-300 font-medium"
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
              <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                DEVELOPMENT OVER TIME
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1">
                The path here.
              </h2>
              <p className="text-sm sm:text-base font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 mt-1">
                How my work across business analysis, technical product management, systems thinking, and software engineering has developed over time.
              </p>
            </div>
          </PullUpSection>

          <div className="relative border-l-2 border-[#E4D0D9] dark:border-[#222222] ml-2 sm:ml-4 pl-5 sm:pl-8 space-y-8 sm:space-y-10">
            {trajectoryMilestones.map((milestone, idx) => (
              <PullUpSection key={idx} delay={idx * 80} duration={700} distance={30}>
                <div className="relative group">
                  {/* Node indicator centered directly on border with cute halo */}
                  <div
                    className="absolute -left-[26px] sm:-left-[38px] top-1.5 w-3 h-3 rounded-full bg-[#D9BFCC] dark:bg-[#333333] border-2 border-[#F8F2EF] dark:border-black group-hover:bg-[#4A3540] dark:group-hover:bg-white transition-colors"
                    aria-hidden="true"
                  />

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#85697A] dark:text-neutral-400">
                      <span className="tabular-nums text-[#4A3540] dark:text-white font-medium">{milestone.period}</span>
                      {milestone.organization && (
                        <>
                          <span aria-hidden="true" className="text-[#D9BFCC] dark:text-neutral-600">·</span>
                          <span className="text-[#6B5261] dark:text-neutral-300 font-heading dark:font-mono">{milestone.organization}</span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg font-heading dark:font-sans font-bold text-[#4A3540] dark:text-white">
                      {milestone.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
                      {milestone.summary}
                    </p>

                    {milestone.learnings && milestone.learnings.length > 0 && (
                      <ul className="mt-2 space-y-1 text-xs font-body dark:font-sans text-[#85697A] dark:text-neutral-400 pl-4 list-disc marker:text-[#D9BFCC] dark:marker:text-neutral-600">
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
          <section className="space-y-6 pt-4 border-t border-[#E4D0D9] dark:border-[#1C1C1C]">
            <div>
              <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                ACTIVE PURSUITS
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1">
                Current focus
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 sm:p-6 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded space-y-2.5 shadow-[0_8px_30px_rgba(74,53,64,0.05)] dark:shadow-none hover:-translate-y-1 transition-all">
                <span className="inline-block px-3 py-0.5 rounded-full dark:rounded bg-[#EADCE4] dark:bg-[#1C1C1C] text-xs font-heading dark:font-mono font-semibold text-[#4A3540] dark:text-white tracking-wider uppercase">
                  Building
                </span>
                <p className="text-xs sm:text-sm font-body dark:font-sans text-[#4A3540] dark:text-neutral-300 leading-relaxed">
                  Working on product ideas, software builds, data intensive products and practical implementation.
                </p>
                <p className="text-xs sm:text-sm font-body dark:font-sans text-[#85697A] dark:text-neutral-400 leading-relaxed">
                  Finalising launch preparation for SkillSift and exploring merchant interaction models through working prototypes like PriceX.
                </p>
              </div>

              <div className="p-5 sm:p-6 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded space-y-2.5 shadow-[0_8px_30px_rgba(74,53,64,0.05)] dark:shadow-none hover:-translate-y-1 transition-all">
                <span className="inline-block px-3 py-0.5 rounded-full dark:rounded bg-[#DFEAF7] dark:bg-[#1C1C1C] text-xs font-heading dark:font-mono font-semibold text-[#264364] dark:text-white tracking-wider uppercase">
                  Learning
                </span>
                <p className="text-xs sm:text-sm font-body dark:font-sans text-[#4A3540] dark:text-neutral-300 leading-relaxed">
                  Deepening technical skills in Python, SQL, database systems, and data engineering fundamentals alongside Computer Science degree studies at LASU.
                </p>
              </div>

              <div className="p-5 sm:p-6 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded space-y-2.5 shadow-[0_8px_30px_rgba(74,53,64,0.05)] dark:shadow-none hover:-translate-y-1 transition-all">
                <span className="inline-block px-3 py-0.5 rounded-full dark:rounded bg-[#F6DDD3] dark:bg-[#1C1C1C] text-xs font-heading dark:font-mono font-semibold text-[#5A3528] dark:text-white tracking-wider uppercase">
                  Exploring
                </span>
                <p className="text-xs sm:text-sm font-body dark:font-sans text-[#4A3540] dark:text-neutral-300 leading-relaxed">
                  The intersection of systems thinking, software engineering, AI workflows, and empirical data validation in complex multi-stakeholder operations.
                </p>
              </div>
            </div>
          </section>
        </PullUpSection>

        {/* Contact CTA */}
        <PullUpSection duration={650} distance={20}>
          <div className="pt-8 border-t border-[#E4D0D9] dark:border-[#1C1C1C] flex items-center justify-between flex-wrap gap-4">
            <span className="text-xs sm:text-sm font-body dark:font-sans text-[#85697A] dark:text-neutral-400">
              Ready to collaborate or discuss an opportunity?
            </span>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading dark:font-sans font-semibold text-[#4A3540] hover:text-[#6B4B5C] dark:text-white dark:hover:text-neutral-300 underline underline-offset-4 transition-colors"
            >
              <span>Let's talk →</span>
            </Link>
          </div>
        </PullUpSection>
      </div>
    </div>
  );
};
