import React, { useState } from 'react';
import {
  Search,
  Layers,
  Wrench,
  ChevronDown
} from 'lucide-react';
import { skillsCategories, toolsCategories } from '../data/skillsTools';
import { PullUpSection } from '../components/PullUpSection';

type ViewMode = 'all' | 'skills' | 'tools';

export const SkillsToolsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Hover & pin state for hover expand/collapse
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [pinnedCategory, setPinnedCategory] = useState<string | null>(null);

  const isExpanded = (id: string) => {
    // If user is actively searching, expand matching categories
    if (searchQuery.trim().length > 0) return true;
    return hoveredCategory === id || pinnedCategory === id;
  };

  const togglePin = (id: string) => {
    setPinnedCategory((prev) => (prev === id ? null : id));
  };

  // Filter skills
  const filteredSkillsCategories = skillsCategories
    .map((category) => {
      const filteredSkills = category.skills.filter(
        (skill) =>
          searchQuery.trim() === '' ||
          skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (skill.context && skill.context.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      return { ...category, skills: filteredSkills };
    })
    .filter((cat) => cat.skills.length > 0);

  // Filter tools
  const filteredToolsCategories = toolsCategories
    .map((category) => {
      const filteredTools = category.tools.filter(
        (tool) =>
          searchQuery.trim() === '' ||
          tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (tool.purpose && tool.purpose.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      return { ...category, tools: filteredTools };
    })
    .filter((cat) => cat.tools.length > 0);

  return (
    <div className="py-12 md:py-20 bg-[#F8F2EF] dark:bg-[#0C0C0C] text-[#4A3540] dark:text-neutral-100 min-h-screen transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* Page Header */}
        <PullUpSection duration={750} distance={32}>
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
              COMPREHENSIVE INVENTORY
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
              Skills & Tools
            </h1>
            <p className="text-base sm:text-lg font-heading dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
              A structured inventory distinguishing <strong className="text-[#4A3540] dark:text-white font-semibold">Skills</strong> (what I can do) from <strong className="text-[#4A3540] dark:text-white font-semibold">Tools & Technologies</strong> (what I use). Grounded in verified project evidence and technical specifications.
            </p>
          </div>
        </PullUpSection>

        {/* View Controls & Search Bar */}
        <PullUpSection delay={100} duration={700} distance={24}>
          <div className="pb-4 border-b border-[#E4D0D9] dark:border-[#222222] flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Text-based Segmented View Filter */}
            <div
              role="tablist"
              aria-label="View toggle between skills and tools"
              className="flex items-center gap-6 overflow-x-auto no-scrollbar"
            >
              <button
                role="tab"
                aria-selected={viewMode === 'all'}
                onClick={() => setViewMode('all')}
                className={`relative pb-2 text-xs sm:text-sm font-heading dark:font-mono whitespace-nowrap transition-colors cursor-pointer ${
                  viewMode === 'all'
                    ? 'text-[#4A3540] dark:text-white font-bold'
                    : 'text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white font-medium'
                }`}
              >
                <span>All Categories</span>
                {viewMode === 'all' && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D9BFCC] dark:bg-white"
                  />
                )}
              </button>

              <button
                role="tab"
                aria-selected={viewMode === 'skills'}
                onClick={() => setViewMode('skills')}
                className={`relative pb-2 text-xs sm:text-sm font-heading dark:font-mono whitespace-nowrap transition-colors cursor-pointer ${
                  viewMode === 'skills'
                    ? 'text-[#4A3540] dark:text-white font-bold'
                    : 'text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white font-medium'
                }`}
              >
                <span>Skills</span>
                {viewMode === 'skills' && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D9BFCC] dark:bg-white"
                  />
                )}
              </button>

              <button
                role="tab"
                aria-selected={viewMode === 'tools'}
                onClick={() => setViewMode('tools')}
                className={`relative pb-2 text-xs sm:text-sm font-heading dark:font-mono whitespace-nowrap transition-colors cursor-pointer ${
                  viewMode === 'tools'
                    ? 'text-[#4A3540] dark:text-white font-bold'
                    : 'text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white font-medium'
                }`}
              >
                <span>Tools & Technologies</span>
                {viewMode === 'tools' && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D9BFCC] dark:bg-white"
                  />
                )}
              </button>
            </div>

            {/* Keyword Search */}
            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#85697A] dark:text-neutral-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter skills or tools..."
                className="w-full pl-9 pr-3.5 py-1.5 text-xs font-heading dark:font-mono bg-[#FFFCFA] dark:bg-[#141414] border border-[#E4D0D9] dark:border-[#222222] rounded-md text-[#4A3540] dark:text-white placeholder-[#85697A] dark:placeholder-neutral-500 focus:outline-none focus:border-[#D9BFCC] dark:focus:border-neutral-400 shadow-xs transition-colors"
              />
            </div>
          </div>
        </PullUpSection>

        {/* SECTION 1: SKILLS */}
        {(viewMode === 'all' || viewMode === 'skills') && (
          <section className="space-y-4">
            <PullUpSection duration={700} distance={28}>
              <div className="flex items-center gap-2.5 pb-2">
                <div className="w-7 h-7 rounded-md flex items-center justify-center bg-[#F1E7E6] dark:bg-[#1C1C1C] text-[#4A3540] dark:text-neutral-200">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <h2 className="text-lg sm:text-xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                  Skills — What I can do
                </h2>
              </div>
            </PullUpSection>

            <div className="space-y-3">
              {filteredSkillsCategories.map((category) => {
                const expanded = isExpanded(category.id);
                return (
                  <div
                    key={category.id}
                    onMouseEnter={() => setHoveredCategory(category.id)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    onClick={() => togglePin(category.id)}
                    className={`bg-[#FFFCFA] dark:bg-[#141414] border rounded-lg dark:rounded overflow-hidden transition-all duration-200 cursor-pointer select-none ${
                      expanded
                        ? 'border-[#D9BFCC] dark:border-[#383838] shadow-xs'
                        : 'border-[#E4D0D9] dark:border-[#222222] hover:border-[#D9BFCC] dark:hover:border-[#2E2E2E]'
                    }`}
                  >
                    {/* Header */}
                    <div className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left">
                      <div className="space-y-0.5">
                        <h3 className="text-sm sm:text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                          {category.name}
                        </h3>
                        <p className="text-xs font-heading dark:font-sans text-[#6B5261] dark:text-neutral-400">
                          {category.description}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#85697A] dark:text-neutral-400 shrink-0 transition-transform duration-300 ${
                          expanded ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </div>

                    {/* Smooth CSS Grid Expansion */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-4 pt-2 border-t border-[#EBDCE3] dark:border-[#222222] bg-[#F8F2EF]/50 dark:bg-[#111111]">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-2">
                            {category.skills.map((skill, idx) => (
                              <div
                                key={idx}
                                className="p-3 bg-[#FFFCFA] dark:bg-[#161616] border border-[#E4D0D9] dark:border-[#262626] rounded-md space-y-1 shadow-xs"
                              >
                                <div className="text-xs font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                                  {skill.name}
                                </div>
                                {skill.context && (
                                  <div className="text-[11px] sm:text-xs font-heading dark:font-sans text-[#6B5261] dark:text-neutral-400 leading-relaxed">
                                    {skill.context}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* SECTION 2: TOOLS & TECHNOLOGIES */}
        {(viewMode === 'all' || viewMode === 'tools') && (
          <section className="space-y-4 pt-4">
            <PullUpSection duration={700} distance={28}>
              <div className="flex items-center gap-2.5 pb-2 border-t border-[#E4D0D9] dark:border-[#222222] pt-6">
                <div className="w-7 h-7 rounded-md flex items-center justify-center bg-[#F1E7E6] dark:bg-[#1C1C1C] text-[#4A3540] dark:text-neutral-200">
                  <Wrench className="w-3.5 h-3.5" />
                </div>
                <h2 className="text-lg sm:text-xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                  Tools & Technologies — What I use
                </h2>
              </div>
            </PullUpSection>

            <div className="space-y-3">
              {filteredToolsCategories.map((category) => {
                const expanded = isExpanded(category.id);
                return (
                  <div
                    key={category.id}
                    onMouseEnter={() => setHoveredCategory(category.id)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    onClick={() => togglePin(category.id)}
                    className={`bg-[#FFFCFA] dark:bg-[#141414] border rounded-lg dark:rounded overflow-hidden transition-all duration-200 cursor-pointer select-none ${
                      expanded
                        ? 'border-[#D9BFCC] dark:border-[#383838] shadow-xs'
                        : 'border-[#E4D0D9] dark:border-[#222222] hover:border-[#D9BFCC] dark:hover:border-[#2E2E2E]'
                    }`}
                  >
                    {/* Header */}
                    <div className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left">
                      <div className="space-y-0.5">
                        <h3 className="text-sm sm:text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                          {category.name}
                        </h3>
                        <p className="text-xs font-heading dark:font-sans text-[#6B5261] dark:text-neutral-400">
                          {category.description}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#85697A] dark:text-neutral-400 shrink-0 transition-transform duration-300 ${
                          expanded ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </div>

                    {/* Smooth CSS Grid Expansion */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-4 pt-2 border-t border-[#EBDCE3] dark:border-[#222222] bg-[#F8F2EF]/50 dark:bg-[#111111]">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-2">
                            {category.tools.map((tool, idx) => (
                              <div
                                key={idx}
                                className="p-3 bg-[#FFFCFA] dark:bg-[#161616] border border-[#E4D0D9] dark:border-[#262626] rounded-md space-y-1 shadow-xs"
                              >
                                <div className="text-xs font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                                  {tool.name}
                                </div>
                                {tool.purpose && (
                                  <div className="text-[11px] sm:text-xs font-heading dark:font-sans text-[#6B5261] dark:text-neutral-400 leading-relaxed">
                                    {tool.purpose}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
