import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Code2, Database, Sparkles } from 'lucide-react';
import { PullUpSection } from './PullUpSection';

export const SkillsPreview: React.FC = () => {
  const groups = [
    {
      title: 'Product Discovery, Technical Specifications & Delivery',
      icon: <Layers className="w-5 h-5 text-white" />,
      tagline: 'Requirements, roadmaps & team delivery',
      description:
        'Translating business needs into product requirements, defining MVP scope, documenting user journeys and screen behaviour, writing PRDs, FRDs and TRDs, creating Gherkin acceptance criteria, decomposing backlogs, and coordinating delivery across multidisciplinary teams.',
      keyItems: [
        'PRD / FRD / TRD',
        'API Contracts',
        'Screen-Level Specifications',
        'Figma Design-to-Build Reviews',
        'Sprint Planning',
        'Staging QA & Defect Triage'
      ]
    },
    {
      title: 'Software Engineering, Systems & AI-Assisted Development',
      icon: <Code2 className="w-5 h-5 text-white" />,
      tagline: 'Prototypes, architecture & integrations',
      description:
        'Building interactive frontend products and full-stack prototypes with AI models and AI-assisted coding tools. Working with application architecture, entity-relationship schemas, REST APIs, authentication, session management, state handling, and frontend/backend integration.',
      keyItems: [
        'Frontend Development',
        'AI-Assisted Full-Stack Prototyping',
        'Entity-Relationship Modelling',
        'REST API Integration',
        'TypeScript & React',
        'Next.js',
        'Node.js',
        'PostgreSQL & SQL'
      ]
    },
    {
      title: 'Business Analysis, Process Design & Data Management',
      icon: <Database className="w-5 h-5 text-white" />,
      tagline: 'Process mapping, controls & data governance',
      description:
        'Gathering stakeholder requirements, mapping current and future-state processes, identifying gaps and root causes, documenting business rules, developing BRDs and SOPs, and improving operational controls. Extracting, cleaning, reconciling, and structuring inconsistent records using Python, SQL, and spreadsheets.',
      keyItems: [
        'As-Is / To-Be Process Mapping',
        'BRD & SOP Authoring',
        'Requirements Elicitation',
        'RACI Matrices',
        'Data Cleaning & Reconciliation',
        'Inventory Controls',
        'Operational Reporting'
      ]
    },
    {
      title: 'Data Analysis & Exploration',
      icon: <Sparkles className="w-5 h-5 text-white" />,
      tagline: 'Querying, statistical analysis & visualization',
      description:
        'Using Python, SQL, and spreadsheets to clean, transform, query, and analyse datasets. Applying exploratory data analysis, statistical methods, and data visualisation to identify patterns, investigate anomalies, validate findings, and communicate insights from data.',
      keyItems: [
        'Python',
        'SQL',
        'Pandas',
        'NumPy',
        'Data Cleaning & Transformation',
        'Exploratory Data Analysis',
        'Statistical Analysis',
        'Data Visualisation',
        'Data Quality Checks',
        'Spreadsheet Analysis'
      ]
    }
  ];

  return (
    <section className="py-14 sm:py-20 border-t border-[#171717] bg-black">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with PullUp */}
        <PullUpSection duration={750} distance={32}>
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              CAPABILITIES & TOOLING
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1.5">
              What I work with
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 mt-2 leading-relaxed">
              I work across product definition, software development, technical systems, business analysis, and data workflows. I combine structured problem-solving with hands-on prototyping, technical documentation, and implementation-focused work.
            </p>
          </div>
        </PullUpSection>

        {/* 4 Curated Groups Grid - Animatic Staggered Pull Up */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {groups.map((group, idx) => (
            <PullUpSection
              key={group.title}
              delay={idx * 90}
              duration={800}
              distance={40}
              className="h-full"
            >
              <div className="h-full bg-[#0A0A0A] border border-[#1C1C1C] rounded-lg p-5 sm:p-6 flex flex-col justify-between hover:border-[#333333] transition-colors">
                <div>
                  <div className="mb-3 sm:mb-4">
                    {group.icon}
                  </div>
                  <h3 className="text-base font-semibold text-white">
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
          <div className="mt-8 sm:mt-10 flex items-center justify-end pt-4 border-t border-[#171717]">
            <Link
              to="/skills-tools"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-neutral-300 transition-colors py-1 underline underline-offset-4"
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
