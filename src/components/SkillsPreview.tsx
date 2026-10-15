import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Code2, Database } from 'lucide-react';
import { PullUpSection } from './PullUpSection';

export const SkillsPreview: React.FC = () => {
  const groups = [
    {
      title: 'Product Management & Systems',
      icon: <Layers className="w-5 h-5 text-white" />,
      tagline: 'Discovery, decomposition & process governance',
      description:
        'Product discovery, user journeys, PRDs & FRDs, MVP scoping, feature prioritization, roadmaps, stakeholder alignment, BPMN process analysis, BRD/SOP documentation, RACI matrices, and engineering handoff.',
      keyItems: ['PRD / FRD / TRD', 'User Journey Mapping', 'BPMN 2.0 Process Design', 'RACI Matrices', 'Sprint & Backlog Decomposition']
    },
    {
      title: 'Software Development',
      icon: <Code2 className="w-5 h-5 text-white" />,
      tagline: 'Type-safe frontends & web systems',
      description:
        'TypeScript, JavaScript, Python, SQL, Java, React, Next.js, Node.js, HTML5, CSS3/Tailwind CSS, Git version control, Supabase/PostgreSQL, RESTful APIs, and responsive WCAG-compliant interface engineering.',
      keyItems: ['React & Next.js', 'TypeScript', 'Tailwind CSS', 'REST API Architecture', 'Git / GitHub']
    },
    {
      title: 'AI, Data & Research',
      icon: <Database className="w-5 h-5 text-white" />,
      tagline: 'Empirical data & computational evaluation',
      description:
        'Relational SQL querying, data cleaning and validation, Power BI reporting, research synthesis, computational methods, and academic research evaluating automated medical imaging segmentation models.',
      keyItems: ['SQL Aggregation', 'Power BI', 'Empirical Research Methods', 'Model Robustness Evaluation', 'Data Profiling']
    }
  ];

  return (
    <section className="py-14 sm:py-20 border-t border-[#171717] bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with PullUp */}
        <PullUpSection duration={750} distance={32}>
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              CAPABILITIES & TOOLING
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1.5">
              What I work with
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 mt-2 leading-relaxed">
              Different problems call for different methods. These are the capabilities I draw on to understand systems, define solutions and contribute to implementation.
            </p>
          </div>
        </PullUpSection>

        {/* 3 Prominent Curated Groups - Animatic Staggered Pull Up */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {groups.map((group, idx) => (
            <PullUpSection
              key={group.title}
              delay={idx * 120}
              duration={800}
              distance={44}
              className="h-full"
            >
              <div className="h-full bg-[#0A0A0A] border border-[#1C1C1C] rounded-lg p-5 sm:p-6 flex flex-col justify-between hover:border-[#333333] transition-colors">
                <div>
                  {/* No icon borders! */}
                  <div className="mb-3 sm:mb-4">
                    {group.icon}
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                  <div className="text-xs font-mono text-neutral-400 mt-1">
                    {group.tagline}
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 mt-2.5 sm:mt-3 leading-relaxed">
                    {group.description}
                  </p>
                </div>

                {/* Curated highlights list */}
                <div className="mt-5 sm:mt-6 pt-4 border-t border-[#1C1C1C]">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-2">
                    Featured Capabilities
                  </div>
                  <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-neutral-300">
                    {group.keyItems.map((item, i) => (
                      <React.Fragment key={item}>
                        <span>{item}</span>
                        {i < group.keyItems.length - 1 && (
                          <span aria-hidden="true" className="text-neutral-600">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </PullUpSection>
          ))}
        </div>

        {/* Clear link to full /skills-tools page - Responsive stack on mobile with PullUp */}
        <PullUpSection delay={150} duration={700} distance={24}>
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-4 border-t border-[#171717]">
            <p className="text-xs text-neutral-400">
              Explore the complete, categorized inventory of skills, methods, languages, and software tools.
            </p>
            <Link
              to="/skills-tools"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-neutral-300 transition-colors py-1 underline underline-offset-4 self-start sm:self-auto"
            >
              <span>Explore all skills and tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </PullUpSection>
      </div>
    </section>
  );
};
