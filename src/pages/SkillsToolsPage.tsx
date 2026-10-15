import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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

  const totalSkillsCount = skillsCategories.reduce((acc, c) => acc + c.skills.length, 0);
  const totalToolsCount = toolsCategories.reduce((acc, c) => acc + c.tools.length, 0);

  return (
    <div className="py-12 md:py-20 bg-black text-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header with Animatic Pull Up */}
        <PullUpSection duration={750} distance={32}>
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              COMPREHENSIVE INVENTORY
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Skills & Tools
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              A structured inventory distinguishing <strong className="text-white font-medium">Skills</strong> (what I can do) from <strong className="text-white font-medium">Tools & Technologies</strong> (what I use). Grounded in verified project evidence, production implementations, and technical training.
            </p>
          </div>
        </PullUpSection>

        {/* View Controls & Search Bar */}
        <PullUpSection delay={100} duration={700} distance={24}>
          <div className="pb-6 border-b border-[#1C1C1C] flex flex-col md:flex-row md:items-center justify-between gap-6">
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
                className={`relative pb-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded px-1 cursor-pointer ${
                  viewMode === 'all'
                    ? 'text-white font-semibold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <span>All Categories</span>
                {viewMode === 'all' && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-white rounded-full"
                  />
                )}
              </button>

              <button
                role="tab"
                aria-selected={viewMode === 'skills'}
                onClick={() => setViewMode('skills')}
                className={`relative pb-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded px-1 cursor-pointer ${
                  viewMode === 'skills'
                    ? 'text-white font-semibold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <span>Skills ({totalSkillsCount})</span>
                {viewMode === 'skills' && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-white rounded-full"
                  />
                )}
              </button>

              <button
                role="tab"
                aria-selected={viewMode === 'tools'}
                onClick={() => setViewMode('tools')}
                className={`relative pb-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded px-1 cursor-pointer ${
                  viewMode === 'tools'
                    ? 'text-white font-semibold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <span>Tools & Technologies ({totalToolsCount})</span>
                {viewMode === 'tools' && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-white rounded-full"
                  />
                )}
              </button>
            </div>

            {/* Quick Keyword Search & Expand Actions */}
            <div className="flex items-center gap-3">
              <div className="relative w-full md:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter skills or tools..."
                  className="w-full pl-9 pr-3.5 py-1.5 text-xs bg-[#0D0D0D] border border-[#222222] rounded text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-400"
                />
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-neutral-400 border-l border-[#1C1C1C] pl-3">
                <button
                  onClick={expandAll}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Expand
                </button>
                <span className="text-neutral-600">/</span>
                <button
                  onClick={collapseAll}
                  className="hover:text-white transition-colors cursor-pointer"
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
                <div className="flex items-center gap-2.5">
                  <Layers className="w-5 h-5 text-white" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    Skills — What I can do
                  </h2>
                </div>
                <span className="text-xs font-mono text-neutral-400">
                  {filteredSkillsCategories.reduce((acc, c) => acc + c.skills.length, 0)} capabilities
                </span>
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
                    <div className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-lg overflow-hidden transition-colors">
                      {/* Accordion Header */}
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-start sm:items-center justify-between gap-4 text-left hover:bg-[#121212] transition-colors cursor-pointer"
                        aria-expanded={!isCollapsed}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-base sm:text-lg font-semibold text-white">
                              {category.name}
                            </h3>
                            <span className="text-xs font-mono text-neutral-400 tabular-nums">
                              ({category.skills.length})
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-neutral-400">
                            {category.description}
                          </p>
                        </div>
                        <div className="p-1 rounded text-neutral-400 hover:text-white shrink-0 mt-1 sm:mt-0">
                          {isCollapsed ? (
                            <ChevronDown className="w-4 h-4 text-neutral-400" />
                          ) : (
                            <ChevronUp className="w-4 h-4 text-neutral-400" />
                          )}
                        </div>
                      </button>

                      {/* Expanded Content */}
                      {!isCollapsed && (
                        <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2 border-t border-[#1C1C1C] bg-[#0E0E0E]">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-3">
                            {category.skills.map((skill, idx) => (
                              <div
                                key={idx}
                                className="p-3 bg-[#121212] border border-[#1C1C1C] rounded space-y-1 hover:border-[#2C2C2C] transition-colors"
                              >
                                <div className="text-xs font-medium text-white">
                                  {skill.name}
                                </div>
                                {skill.context && (
                                  <div className="text-[11px] text-neutral-400 leading-relaxed">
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
              <div className="flex items-center justify-between border-t border-[#1C1C1C] pt-10">
                <div className="flex items-center gap-2.5">
                  <Wrench className="w-5 h-5 text-white" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    Tools & Technologies — What I use
                  </h2>
                </div>
                <span className="text-xs font-mono text-neutral-400">
                  {filteredToolsCategories.reduce((acc, c) => acc + c.tools.length, 0)} instruments
                </span>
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
                    <div className="bg-[#0A0A0A] border border-[#1C1C1C] rounded-lg overflow-hidden transition-colors">
                      {/* Accordion Header */}
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-start sm:items-center justify-between gap-4 text-left hover:bg-[#121212] transition-colors cursor-pointer"
                        aria-expanded={!isCollapsed}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-base sm:text-lg font-semibold text-white">
                              {category.name}
                            </h3>
                            <span className="text-xs font-mono text-neutral-400 tabular-nums">
                              ({category.tools.length})
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-neutral-400">
                            {category.description}
                          </p>
                        </div>
                        <div className="p-1 rounded text-neutral-400 hover:text-white shrink-0 mt-1 sm:mt-0">
                          {isCollapsed ? (
                            <ChevronDown className="w-4 h-4 text-neutral-400" />
                          ) : (
                            <ChevronUp className="w-4 h-4 text-neutral-400" />
                          )}
                        </div>
                      </button>

                      {/* Expanded Content */}
                      {!isCollapsed && (
                        <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2 border-t border-[#1C1C1C] bg-[#0E0E0E]">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-3">
                            {category.tools.map((tool, idx) => (
                              <div
                                key={idx}
                                className="p-3 bg-[#121212] border border-[#1C1C1C] rounded space-y-1 hover:border-[#2C2C2C] transition-colors"
                              >
                                <div className="text-xs font-medium text-white font-mono">
                                  {tool.name}
                                </div>
                                {tool.purpose && (
                                  <div className="text-[11px] text-neutral-400 leading-relaxed">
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

        {/* Cross Link to Education & Recognition */}
        <PullUpSection duration={650} distance={20}>
          <div className="pt-10 border-t border-[#1C1C1C] flex items-center justify-between flex-wrap gap-4">
            <p className="text-xs text-neutral-400">
              See verified academic standing, professional credentials, and training programs supporting these capabilities.
            </p>
            <Link
              to="/education-recognition"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-white hover:text-neutral-300 transition-colors underline underline-offset-4"
            >
              <span>Explore Education & Recognition →</span>
            </Link>
          </div>
        </PullUpSection>
      </div>
    </div>
  );
};
