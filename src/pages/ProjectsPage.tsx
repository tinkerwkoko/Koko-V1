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
    <div className="py-12 md:py-20 bg-[#F8F2EF] dark:bg-black text-[#4A3540] dark:text-white min-h-screen transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header with Animatic Pull Up */}
        <PullUpSection duration={750} distance={32}>
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
              PROJECT CATALOGUE & EVIDENCE
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
              Work, explored in detail.
            </h1>
            <p className="text-base sm:text-lg font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
              Products, processes and technical builds, documented from the original problem through the decisions, execution and evidence.
            </p>
          </div>
        </PullUpSection>

        {/* Filter Navigation Bar - Centered Pill Tabs */}
        <PullUpSection delay={100} duration={700} distance={24}>
          <div className="mt-8 sm:mt-12 pb-4 border-b border-[#E4D0D9] dark:border-[#1C1C1C] flex justify-center">
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex items-center justify-center gap-2 sm:gap-3 p-1.5 rounded-full dark:rounded bg-[#F1E7E6] dark:bg-[#0D0D0D] border border-[#E4D0D9] dark:border-[#1F1F1F] overflow-x-auto no-scrollbar"
            >
              {filterOptions.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-3.5 sm:px-5 py-1.5 text-xs sm:text-sm font-heading dark:font-mono rounded-full dark:rounded whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9BFCC] dark:focus-visible:ring-white cursor-pointer ${
                      isActive
                        ? 'bg-[#D9BFCC] text-[#38232F] font-semibold shadow-xs dark:bg-white dark:text-black'
                        : 'text-[#85697A] hover:text-[#4A3540] hover:bg-[#FFFCFA]/60 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-transparent font-medium'
                    }`}
                  >
                    <span>{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </PullUpSection>

        {/* Projects Grid with Staggered Animatic Pull-Up */}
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
