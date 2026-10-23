import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Code2, Database, Sparkles } from 'lucide-react';
import { PullUpSection } from './PullUpSection';

export const SkillsPreview: React.FC = () => {
  const groups = [
    {
      title: 'Product Discovery, Technical Specifications & Delivery',
      icon: <Layers className="w-5 h-5 text-[#4A3540] dark:text-white" />,
      iconBg: 'bg-[#EADCE4] dark:bg-[#1C1C1C]',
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
      icon: <Code2 className="w-5 h-5 text-[#264364] dark:text-white" />,
      iconBg: 'bg-[#DFEAF7] dark:bg-[#1C1C1C]',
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
      icon: <Database className="w-5 h-5 text-[#5A3528] dark:text-white" />,
      iconBg: 'bg-[#F6DDD3] dark:bg-[#1C1C1C]',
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
      icon: <Sparkles className="w-5 h-5 text-[#204B3B] dark:text-white" />,
      iconBg: 'bg-[#D7EBE3] dark:bg-[#1C1C1C]',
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
    <section className="py-14 sm:py-20 border-t border-[#E5E0DB] dark:border-[#1F1F1F] bg-[#FAF9F6] dark:bg-[#0C0C0C] transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with PullUp */}
        <PullUpSection duration={750} distance={32}>
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-semibold">
              CAPABILITIES & TOOLING
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
              What I work with
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              I work across product definition, software development, technical systems, business analysis, and data workflows. I combine structured problem-solving with hands-on prototyping, technical documentation, and implementation-focused work.
            </p>
          </div>
        </PullUpSection>

        {/* 4 Curated Groups Grid */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {groups.map((group, idx) => (
            <PullUpSection
              key={group.title}
              delay={idx * 80}
              duration={750}
              distance={36}
              className="h-full"
            >
              <div className="h-full bg-white dark:bg-[#151515] border border-[#E5E0DB] dark:border-[#242426] rounded-xl p-5 flex flex-col justify-between hover:border-[#C4B7BF] dark:hover:border-[#383838] shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:shadow-none transition-all duration-200">
                <div>
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3.5 ${group.iconBg}`}>
                    {group.icon}
                  </div>
                  <h3 className="text-base sm:text-[17px] font-bold text-neutral-900 dark:text-white leading-snug">
                    {group.title}
                  </h3>
                  <div className="text-xs font-mono font-medium text-[#8D4164] dark:text-[#E8A5C0] mt-1.5">
                    {group.tagline}
                  </div>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300 mt-2.5 leading-relaxed">
                    {group.description}
                  </p>
                </div>

                {/* Curated highlights list */}
                <div className="mt-5 sm:mt-6 pt-4 border-t border-[#EAE5DF] dark:border-[#222224]">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2 font-semibold">
                    Featured Capabilities
                  </div>
                  <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-neutral-800 dark:text-neutral-200 font-mono">
                    {group.keyItems.map((item, i) => (
                      <React.Fragment key={item}>
                        <span>{item}</span>
                        {i < group.keyItems.length - 1 && (
                          <span aria-hidden="true" className="text-neutral-400 dark:text-neutral-600">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </PullUpSection>
          ))}
        </div>

        {/* Clear link to full /skills-tools page */}
        <PullUpSection delay={150} duration={700} distance={24}>
          <div className="mt-8 sm:mt-10 flex items-center justify-end pt-4 border-t border-[#E5E0DB] dark:border-[#222224]">
            <Link
              to="/skills-tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 hover:text-[#8D4164] dark:text-white dark:hover:text-pink-300 transition-colors py-1 underline underline-offset-4"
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
