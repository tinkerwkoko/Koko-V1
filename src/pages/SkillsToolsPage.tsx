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
    <div className="py-12 md:py-20 bg-black text-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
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

        {/* View Controls & Search Bar */}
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
              <span>Skills</span>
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
              <span>Tools & Tech</span>
              {viewMode === 'tools' && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-white rounded-full"
                />
              )}
            </button>
          </div>

          {/* Search Input & Expand/Collapse - Fully responsive on mobile */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by keyword..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-[#0D0D0D] border border-[#222222] rounded text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-400"
              />
            </div>
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={expandAll}
                className="px-3 py-1.5 text-xs text-neutral-300 hover:text-white hover:bg-[#141414] rounded border border-[#222222] whitespace-nowrap cursor-pointer"
              >
                Expand All
              </button>
              <button
                onClick={collapseAll}
                className="px-3 py-1.5 text-xs text-neutral-300 hover:text-white hover:bg-[#141414] rounded border border-[#222222] whitespace-nowrap cursor-pointer"
              >
                Collapse
              </button>
            </div>
          </div>
        </div>

        {/* PART 1: SKILLS INVENTORY */}
        {(viewMode === 'all' || viewMode === 'skills') && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                  PART ONE
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-white mt-1 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-white" />
                  <span>Skills — What I can do</span>
                </h2>
              </div>
              <span className="text-xs font-mono text-neutral-400">
                {filteredSkillsCategories.length} Categories
              </span>
            </div>

            <div className="space-y-4">
              {filteredSkillsCategories.map((category) => {
                const isCollapsed = collapsedCategories[category.id];
                return (
                  <div
                    key={category.id}
                    className="bg-[#0A0A0A] border border-[#1C1C1C] rounded overflow-hidden"
                  >
                    {/* Disclosure Header */}
                    <button
                      onClick={() => toggleCategory(category.id)}
                      className="w-full px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between text-left hover:bg-[#121212] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer"
                    >
                      <div className="pr-2">
                        <h3 className="text-sm sm:text-base font-semibold text-white">
                          {category.name}
                        </h3>
                        <p className="text-xs text-neutral-400 mt-0.5 line-clamp-2 sm:line-clamp-none">
                          {category.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-2">
                        <span className="text-[11px] sm:text-xs font-mono text-neutral-500">
                          {category.skills.length} skills
                        </span>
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
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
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
                );
              })}
            </div>
          </section>
        )}

        {/* PART 2: TOOLS & TECHNOLOGIES INVENTORY */}
        {(viewMode === 'all' || viewMode === 'tools') && (
          <section className="space-y-6 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                  PART TWO
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-white mt-1 flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-white" />
                  <span>Tools & Technologies — What I use</span>
                </h2>
              </div>
              <span className="text-xs font-mono text-neutral-400">
                {filteredToolsCategories.length} Categories
              </span>
            </div>

            <div className="space-y-4">
              {filteredToolsCategories.map((category) => {
                const isCollapsed = collapsedCategories[category.id];
                return (
                  <div
                    key={category.id}
                    className="bg-[#0A0A0A] border border-[#1C1C1C] rounded overflow-hidden"
                  >
                    {/* Disclosure Header */}
                    <button
                      onClick={() => toggleCategory(category.id)}
                      className="w-full px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between text-left hover:bg-[#121212] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer"
                    >
                      <div className="pr-2">
                        <h3 className="text-sm sm:text-base font-semibold text-white">
                          {category.name}
                        </h3>
                        <p className="text-xs text-neutral-400 mt-0.5 line-clamp-2 sm:line-clamp-none">
                          {category.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-2">
                        <span className="text-[11px] sm:text-xs font-mono text-neutral-500">
                          {category.tools.length} items
                        </span>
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
                );
              })}
            </div>
          </section>
        )}

        {/* Cross Link to Education & Recognition */}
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
      </div>
    </div>
  );
};
