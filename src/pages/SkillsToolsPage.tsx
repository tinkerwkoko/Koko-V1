import React, { useState } from 'react';
import {
  Search,
  Layers,
  Wrench,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { skillsCategories, toolsCategories } from '../data/skillsTools';
import { PullUpSection } from '../components/PullUpSection';

type ViewMode = 'all' | 'skills' | 'tools';

export const SkillsToolsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

  const toggleCategory = (id: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAll = () => setCollapsedCategories({});
  const collapseAll = () => {
    const allIds = [
      ...skillsCategories.map((c) => c.id),
      ...toolsCategories.map((c) => c.id)
    ];
    const newCollapsed: Record<string, boolean> = {};
    allIds.forEach((id) => {
      newCollapsed[id] = true;
    });
    setCollapsedCategories(newCollapsed);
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
    <div className="py-12 md:py-20 bg-[#F8F2EF] dark:bg-black text-[#4A3540] dark:text-white min-h-screen transition-colors duration-200">
      <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header with Animatic Pull Up */}
        <PullUpSection duration={750} distance={32}>
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
              COMPREHENSIVE INVENTORY
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
              Skills & Tools
            </h1>
            <p className="text-base sm:text-lg font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
              A structured inventory distinguishing <strong className="text-[#4A3540] dark:text-white font-semibold">Skills</strong> (what I can do) from <strong className="text-[#4A3540] dark:text-white font-semibold">Tools & Technologies</strong> (what I use). Grounded in verified project evidence, production implementations, and technical training.
            </p>
          </div>
        </PullUpSection>

        {/* View Controls & Search Bar */}
        <PullUpSection delay={100} duration={700} distance={24}>
          <div className="pb-6 border-b border-[#E4D0D9] dark:border-[#1C1C1C] flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Text-based Segmented View Filter */}
            <div
              role="tablist"
              aria-label="View toggle between skills and tools"
              className="flex items-center gap-5 sm:gap-8 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 py-1"
            >
              <button
                role="tab"
                aria-selected={viewMode === 'all'}
                onClick={() => setViewMode('all')}
                className={`relative pb-2 text-sm font-heading dark:font-mono whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D9BFCC] dark:focus-visible:ring-white rounded px-1 cursor-pointer ${
                  viewMode === 'all'
                    ? 'text-[#4A3540] dark:text-white font-semibold'
                    : 'text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white font-medium'
                }`}
              >
                <span>All Categories</span>
                {viewMode === 'all' && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-[#D9BFCC] dark:bg-white rounded-full dark:rounded-none"
                  />
                )}
              </button>

              <button
                role="tab"
                aria-selected={viewMode === 'skills'}
                onClick={() => setViewMode('skills')}
                className={`relative pb-2 text-sm font-heading dark:font-mono whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D9BFCC] dark:focus-visible:ring-white rounded px-1 cursor-pointer ${
                  viewMode === 'skills'
                    ? 'text-[#4A3540] dark:text-white font-semibold'
                    : 'text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white font-medium'
                }`}
              >
                <span>Skills</span>
                {viewMode === 'skills' && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-[#D9BFCC] dark:bg-white rounded-full dark:rounded-none"
                  />
                )}
              </button>

              <button
                role="tab"
                aria-selected={viewMode === 'tools'}
                onClick={() => setViewMode('tools')}
                className={`relative pb-2 text-sm font-heading dark:font-mono whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D9BFCC] dark:focus-visible:ring-white rounded px-1 cursor-pointer ${
                  viewMode === 'tools'
                    ? 'text-[#4A3540] dark:text-white font-semibold'
                    : 'text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white font-medium'
                }`}
              >
                <span>Tools & Technologies</span>
                {viewMode === 'tools' && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-[#D9BFCC] dark:bg-white rounded-full dark:rounded-none"
                  />
                )}
              </button>
            </div>

            {/* Quick Keyword Search & Expand Actions */}
            <div className="flex items-center gap-3">
              <div className="relative w-full md:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#85697A] dark:text-neutral-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter skills or tools..."
                  className="w-full pl-9 pr-3.5 py-2 text-xs font-heading dark:font-mono bg-[#FFFCFA] dark:bg-[#0D0D0D] border border-[#E4D0D9] dark:border-[#222222] rounded-full sm:rounded-xl dark:rounded text-[#4A3540] dark:text-white placeholder-[#85697A] dark:placeholder-neutral-500 focus:outline-none focus:border-[#D9BFCC] dark:focus:border-neutral-400 shadow-xs transition-colors"
                />
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs font-heading dark:font-mono text-[#85697A] dark:text-neutral-400 border-l border-[#E4D0D9] dark:border-[#1C1C1C] pl-3">
                <button
                  onClick={expandAll}
                  className="hover:text-[#4A3540] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Expand
                </button>
                <span className="text-[#85697A]/50 dark:text-neutral-600">/</span>
                <button
                  onClick={collapseAll}
                  className="hover:text-[#4A3540] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Collapse
                </button>
              </div>
            </div>
          </div>
        </PullUpSection>

        {/* SECTION 1: SKILLS */}
        {(viewMode === 'all' || viewMode === 'skills') && (
          <section className="space-y-6">
            <PullUpSection duration={700} distance={28}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent flex items-center justify-center bg-[#EADCE4] text-[#452D3E] dark:text-white">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                    Skills — What I can do
                  </h2>
                </div>
              </div>
            </PullUpSection>

            <div className="space-y-4">
              {filteredSkillsCategories.map((category, catIdx) => {
                const isCollapsed = collapsedCategories[category.id];
                return (
                  <PullUpSection
                    key={category.id}
                    delay={Math.min(catIdx * 70, 250)}
                    duration={750}
                    distance={36}
                  >
                    <div className="bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded overflow-hidden transition-all shadow-[0_8px_30px_rgba(74,53,64,0.04)] dark:shadow-none hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C]">
                      {/* Accordion Header */}
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-start sm:items-center justify-between gap-4 text-left hover:bg-[#F5ECE9]/60 dark:hover:bg-[#121212] transition-colors cursor-pointer"
                        aria-expanded={!isCollapsed}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-base sm:text-lg font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                              {category.name}
                            </h3>
                          </div>
                          <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-400">
                            {category.description}
                          </p>
                        </div>
                        <div className="p-1 rounded text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white shrink-0 mt-1 sm:mt-0">
                          {isCollapsed ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronUp className="w-4 h-4" />
                          )}
                        </div>
                      </button>

                      {/* Expanded Content */}
                      {!isCollapsed && (
                        <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2 border-t border-[#EBDCE3] dark:border-[#1C1C1C] bg-[#F8F2EF]/60 dark:bg-[#0E0E0E]">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-3">
                            {category.skills.map((skill, idx) => (
                              <div
                                key={idx}
                                className="p-3.5 bg-[#FFFCFA] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-xl sm:rounded-2xl dark:rounded space-y-1 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-xs transition-colors"
                              >
                                <div className="text-xs font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                                  {skill.name}
                                </div>
                                {skill.context && (
                                  <div className="text-[11px] sm:text-xs font-body dark:font-sans text-[#6B5261] dark:text-neutral-400 leading-relaxed">
                                    {skill.context}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </PullUpSection>
                );
              })}
            </div>
          </section>
        )}

        {/* SECTION 2: TOOLS & TECHNOLOGIES */}
        {(viewMode === 'all' || viewMode === 'tools') && (
          <section className="space-y-6 pt-6">
            <PullUpSection duration={700} distance={28}>
              <div className="flex items-center justify-between border-t border-[#E4D0D9] dark:border-[#1C1C1C] pt-10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl dark:rounded-none dark:w-auto dark:h-auto dark:bg-transparent flex items-center justify-center bg-[#DFEAF7] text-[#264364] dark:text-white">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                    Tools & Technologies — What I use
                  </h2>
                </div>
              </div>
            </PullUpSection>

            <div className="space-y-4">
              {filteredToolsCategories.map((category, catIdx) => {
                const isCollapsed = collapsedCategories[category.id];
                return (
                  <PullUpSection
                    key={category.id}
                    delay={Math.min(catIdx * 70, 250)}
                    duration={750}
                    distance={36}
                  >
                    <div className="bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded overflow-hidden transition-all shadow-[0_8px_30px_rgba(74,53,64,0.04)] dark:shadow-none hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C]">
                      {/* Accordion Header */}
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-start sm:items-center justify-between gap-4 text-left hover:bg-[#F5ECE9]/60 dark:hover:bg-[#121212] transition-colors cursor-pointer"
                        aria-expanded={!isCollapsed}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-base sm:text-lg font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                              {category.name}
                            </h3>
                          </div>
                          <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-400">
                            {category.description}
                          </p>
                        </div>
                        <div className="p-1 rounded text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white shrink-0 mt-1 sm:mt-0">
                          {isCollapsed ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronUp className="w-4 h-4" />
                          )}
                        </div>
                      </button>

                      {/* Expanded Content */}
                      {!isCollapsed && (
                        <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2 border-t border-[#EBDCE3] dark:border-[#1C1C1C] bg-[#F8F2EF]/60 dark:bg-[#0E0E0E]">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-3">
                            {category.tools.map((tool, idx) => (
                              <div
                                key={idx}
                                className="p-3.5 bg-[#FFFCFA] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-xl sm:rounded-2xl dark:rounded space-y-1 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-xs transition-colors"
                              >
                                <div className="text-xs font-mono font-medium text-[#4A3540] dark:text-white">
                                  {tool.name}
                                </div>
                                {tool.purpose && (
                                  <div className="text-[11px] sm:text-xs font-body dark:font-sans text-[#6B5261] dark:text-neutral-400 leading-relaxed">
                                    {tool.purpose}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </PullUpSection>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
