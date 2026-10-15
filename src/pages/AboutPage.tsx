import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  FileCheck2,
  Terminal
} from 'lucide-react';
import { trajectoryMilestones } from '../data/trajectory';
import { PullUpSection } from '../components/PullUpSection';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 md:py-20 bg-black text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* SECTION A: INTRODUCTION */}
        <PullUpSection duration={750} distance={36}>
          <section className="space-y-6 border-b border-[#1C1C1C] pb-12">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              PHILOSOPHY & PERSPECTIVE
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              How I think about problems.
            </h1>
            <div className="space-y-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
              <p>
                I work across business, users and technology, with a particular interest in understanding how systems behave and how better solutions can be designed.
              </p>
              <p>
                Business analysis has taught me to examine processes, uncover gaps and translate stakeholder needs into structured requirements. Product management has expanded that perspective to include user problems, product decisions, prioritisation and delivery. My Computer Science background and hands-on development work help me engage with the technical systems behind those decisions.
              </p>
              <p>
                I enjoy moving between these perspectives: understanding the problem, working out what needs to change, and helping translate the solution into something teams can execute.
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PullUpSection delay={0} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-3 hover:border-[#2C2C2C] transition-colors">
                <div className="mb-2">
                  <Compass className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  Product and Systems
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  I define problems, investigate user and business needs, structure requirements, map journeys, prioritise work and help teams move from ambiguity to an executable plan.
                </p>
              </div>
            </PullUpSection>

            <PullUpSection delay={100} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-3 hover:border-[#2C2C2C] transition-colors">
                <div className="mb-2">
                  <FileCheck2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  Business Analysis
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  I examine how processes and systems operate, identify gaps, document requirements and design clearer workflows, responsibilities and controls.
                </p>
              </div>
            </PullUpSection>

            <PullUpSection delay={200} duration={750} distance={40} className="h-full">
              <div className="h-full p-6 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-3 hover:border-[#2C2C2C] transition-colors">
                <div className="mb-2">
                  <Terminal className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  Technical Implementation
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  I build software and work with technical artefacts, APIs, data and engineering tools. This helps me understand implementation constraints and connect product decisions to the systems that support them.
                </p>
              </div>
            </PullUpSection>
          </div>
        </section>

        {/* SECTION C: CONNECTED INVENTORIES CALLOUT */}
        <PullUpSection duration={750} distance={32}>
          <section className="p-6 sm:p-8 bg-[#0A0A0A] border border-[#1C1C1C] rounded flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1 max-w-lg">
              <h3 className="text-base font-semibold text-white">
                Explore Complete Inventories & Credentials
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400">
                Explore categorized skills, tools, academic records, and verified credentials across dedicated references.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                to="/skills-tools"
                className="px-5 py-2.5 text-xs font-medium text-black bg-white hover:bg-neutral-200 active:scale-[0.98] rounded transition-all text-center cursor-pointer"
              >
                Skills & Tools
              </Link>
              <Link
                to="/education-recognition"
                className="px-5 py-2.5 text-xs font-medium text-white bg-[#0D0D0D] border border-[#2B2B2B] hover:border-neutral-400 active:scale-[0.98] rounded transition-all text-center cursor-pointer"
              >
                Education & Recognition
              </Link>
            </div>
          </section>
        </PullUpSection>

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
                How my work across business, product and technology has developed over time.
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
              <div className="p-5 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-white">
                  Building
                </span>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Working on product ideas, software builds and practical implementation across deliberate tools like Toodles and e-commerce platforms.
                </p>
              </div>

              <div className="p-5 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-white">
                  Learning
                </span>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Strengthening my existing technical skills and using data to support better product management and business analysis decisions.
                </p>
              </div>

              <div className="p-5 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-white">
                  Exploring
                </span>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  The intersection of systems, software, AI and empirical data evaluation in healthcare and distributed workflows.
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
