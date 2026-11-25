import React, { useState } from 'react';
import { ProjectCategory } from '../types';
import { projectsData } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { PullUpSection } from '../components/PullUpSection';
import { OrnamentalDivider, BotanicalSprig } from '../components/VintageOrnaments';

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
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Editorial Catalogue Header */}
        <PullUpSection duration={650} distance={20}>
          <header className="max-w-3xl space-y-3 pb-7">
            <div className="inline-flex items-center gap-2 font-archive text-[11px] tracking-[0.12em] uppercase text-[#6C4D35]">
              <BotanicalSprig className="w-4 h-4" />
              <span>Complete Catalogue · {projectsData.length} Archived Dossiers</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#362015] leading-tight">
              Projects &amp; Case Studies
            </h1>
            <p className="font-editorial text-base sm:text-[17px] text-[#4B3021] leading-relaxed">
              Products, operational investigations, technical specifications, and software builds—chronicled from the original problem through decisions, architecture, and verified evidence.
            </p>
          </header>
        </PullUpSection>

        <OrnamentalDivider variant="floral" />

        {/* Soft Oval Stationery Discipline Filter Bar */}
        <PullUpSection delay={60} duration={600} distance={16}>
          <div className="mt-6 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
              <span className="font-archive text-[10.5px] uppercase tracking-[0.12em] text-[#6C4D35] shrink-0">
                Discipline:
              </span>
              <div
                role="tablist"
                aria-label="Filter projects by discipline"
                className="flex items-center gap-2"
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
                      className="vintage-tab"
                    >
                      {isActive && (
                        <span aria-hidden="true" className="text-[10px] text-[#762F32]">
                          ✦
                        </span>
                      )}
                      <span>{filter}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="font-archive text-[11px] text-[#6C4D35] tabular-nums shrink-0">
              Showing {filteredProjects.length} of {projectsData.length}
            </div>
          </div>
        </PullUpSection>

        {/* Archival Documents Grid */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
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

        <div className="pt-12 flex items-center justify-center font-archive text-[10.5px] tracking-[0.14em] text-[#76573C] select-none">
          — Catalogue Index · Vol. 01 —
        </div>
      </div>
    </div>
  );
};
