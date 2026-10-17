import React, { useState } from 'react';
import { ProjectCategory } from '../types';
import { projectsData } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { PullUpSection } from '../components/PullUpSection';

type FilterOption = 'All' | ProjectCategory;

const filterOptions: FilterOption[] = [
  'All',
  'PM',
  'BA',
  'Software Dev',
  'AI & Data'
];

export const ProjectsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProjects = projectsData.filter((project) => {
    return (
      activeFilter === 'All' || project.categories.includes(activeFilter as ProjectCategory)
    );
  });

  return (
    <div className="py-12 md:py-20 bg-black text-white min-h-screen">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header with Animatic Pull Up */}
        <PullUpSection duration={750} distance={32}>
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              PROJECT CATALOGUE & EVIDENCE
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Work, explored in detail.
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              Products, processes and technical builds, documented from the original problem through the decisions, execution and evidence.
            </p>
          </div>
        </PullUpSection>

        {/* Filter Navigation Bar - Centered */}
        <PullUpSection delay={100} duration={700} distance={24}>
          <div className="mt-8 sm:mt-12 pb-4 border-b border-[#1C1C1C] flex justify-center">
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex items-center justify-center gap-5 sm:gap-8 md:gap-10 overflow-x-auto no-scrollbar py-1"
            >
              {filterOptions.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative pb-2 text-sm sm:text-base whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded px-2 cursor-pointer ${
                      isActive
                        ? 'text-white font-semibold'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span>{filter}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-white rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </PullUpSection>

        {/* Projects Grid with Staggered Animatic Pull-Up */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <PullUpSection
              key={project.slug}
              delay={Math.min((idx % 4) * 100, 300)}
              duration={750}
              distance={40}
              className="h-full"
            >
              <ProjectCard project={project} />
            </PullUpSection>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-16 text-center py-16 border border-[#222222] rounded bg-[#0A0A0A]">
            <p className="text-sm text-neutral-400">
              No projects matched your criteria.
            </p>
            <button
              onClick={() => setActiveFilter('All')}
              className="mt-3 text-xs text-white underline underline-offset-4 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
