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
    <div className="py-12 md:py-20 bg-[#F8F2EF] dark:bg-[#0C0C0C] text-[#4A3540] dark:text-neutral-100 min-h-screen transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <PullUpSection duration={750} distance={32}>
          <div className="max-w-2xl space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
              Selected projects
            </h1>
            <p className="text-sm sm:text-base font-heading dark:font-sans text-[#6B5261] dark:text-neutral-400">
              Work explored in detail
            </p>
            <p className="text-xs sm:text-sm font-heading dark:font-sans text-[#85697A] dark:text-neutral-400 leading-relaxed pt-1">
              Products, processes and technical builds, documented from the original problem through decisions, execution and evidence.
            </p>
          </div>
        </PullUpSection>

        {/* Filter Navigation Bar - Clean Unboxed Text Tabs (No buttons / No pills) */}
        <PullUpSection delay={100} duration={700} distance={24}>
          <div className="mt-8 sm:mt-10 pb-3 border-b border-[#E4D0D9] dark:border-[#222222] flex items-center gap-6 overflow-x-auto no-scrollbar">
            <span className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-500 shrink-0">
              Discipline:
            </span>
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex items-center gap-5 sm:gap-7"
            >
              {filterOptions.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative pb-1.5 text-xs sm:text-sm font-heading dark:font-mono transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-[#4A3540] dark:text-white font-bold'
                        : 'text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white font-medium'
                    }`}
                  >
                    <span>{filter}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D9BFCC] dark:bg-white"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </PullUpSection>

        {/* Projects Grid */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => (
            <PullUpSection
              key={project.slug}
              delay={idx * 100}
              duration={750}
              distance={40}
              className="h-full"
            >
              <ProjectCard project={project} />
            </PullUpSection>
          ))}
        </div>
      </div>
    </div>
  );
};
