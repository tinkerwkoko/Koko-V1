import React, { useState } from 'react';
import { ProjectCategory } from '../types';
import { projectsData } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { PullUpSection } from '../components/PullUpSection';

type FilterOption = 'All' | ProjectCategory;

const filterOptions: FilterOption[] = ['All', 'PM', 'BA', 'Software Dev', 'AI & Data'];

export const ProjectsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProjects = projectsData.filter(
    (project) =>
      activeFilter === 'All' || project.categories.includes(activeFilter as ProjectCategory)
  );

  return (
    <div className="py-10 sm:py-14 text-[#4B3021]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Catalogue Header */}
        <PullUpSection duration={650} distance={20}>
          <header className="max-w-3xl space-y-3 pb-7 border-b border-[#4B3021]/25">
            <div className="font-archive text-[11px] tracking-[0.14em] uppercase text-[#76573C]">
              Complete Index · {projectsData.length} Archived Works
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#3A2316] leading-tight">
              Projects &amp; Case Studies
            </h1>
            <p className="font-editorial text-base sm:text-[17px] text-[#5B3E2B] leading-relaxed">
              Products, operational investigations, technical specifications, and software builds—documented from the original problem through decisions, architecture, and evidence.
            </p>
          </header>
        </PullUpSection>

        {/* Clean Hairline Discipline Filter Bar */}
        <PullUpSection delay={60} duration={600} distance={16}>
          <div className="mt-6 pb-3 border-b border-[#4B3021]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-5 overflow-x-auto no-scrollbar">
              <span className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#76573C] shrink-0">
                Classification:
              </span>
              <div
                role="tablist"
                aria-label="Filter projects by discipline"
                className="flex items-center gap-5"
              >
                {filterOptions.map((filter) => {
                  const isActive = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(filter)}
                      className={`relative pb-1 font-archive text-xs tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'text-[#762F32] font-semibold'
                          : 'text-[#6E5037] hover:text-[#3A2316]'
                      }`}
                    >
                      <span>{filter}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#762F32]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="font-archive text-[11px] text-[#76573C] tabular-nums shrink-0">
              Showing {filteredProjects.length} of {projectsData.length}
            </div>
          </div>
        </PullUpSection>

        {/* Archival Documents Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProjects.map((project, idx) => (
            <PullUpSection
              key={project.slug}
              delay={Math.min(idx * 45, 250)}
              duration={650}
              distance={22}
              className="h-full"
            >
              <ProjectCard project={project} index={idx} />
            </PullUpSection>
          ))}
        </div>
      </div>
    </div>
  );
};
