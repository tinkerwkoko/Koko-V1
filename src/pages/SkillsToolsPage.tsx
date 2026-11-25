import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { skillsCategories, toolsCategories } from '../data/skillsTools';
import { PullUpSection } from '../components/PullUpSection';
import { OrnamentalDivider, BotanicalSprig } from '../components/VintageOrnaments';

type ViewMode = 'all' | 'skills' | 'tools';

export const SkillsToolsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    [skillsCategories[0]?.id ?? '']: true,
    [toolsCategories[0]?.id ?? '']: true
  });

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isExpanded = (id: string) => {
    if (searchQuery.trim().length > 0) return true;
    return !!openCategories[id];
  };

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

  const noMatches =
    (viewMode === 'skills' && filteredSkillsCategories.length === 0) ||
    (viewMode === 'tools' && filteredToolsCategories.length === 0) ||
    (viewMode === 'all' &&
      filteredSkillsCategories.length === 0 &&
      filteredToolsCategories.length === 0);

  return (
    <div className="py-10 md:py-16 text-[#4B3021]">
      <div className="max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Page Header */}
        <PullUpSection duration={650} distance={24}>
          <div className="max-w-3xl space-y-2.5">
            <div className="inline-flex items-center gap-2 font-archive text-[11px] tracking-[0.12em] uppercase text-[#762F32]">
              <BotanicalSprig className="w-4 h-4" />
              <span>Compendium of Craft · Reference Catalogue</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#362015] leading-[1.08]">
              Skills &amp; Instruments
            </h1>
            <p className="font-editorial text-[15px] sm:text-base text-[#4B3021] leading-relaxed">
              A structured reference compendium distinguishing{' '}
              <strong className="font-semibold text-[#362015]">Disciplines &amp; Skills</strong> (matters of craft) from{' '}
              <strong className="font-semibold text-[#362015]">Apparatus &amp; Instruments</strong> (tools employed)—grounded in verified deliverables and technical specifications.
            </p>
          </div>
        </PullUpSection>

        <OrnamentalDivider variant="floral" />

        {/* Soft Oval Stationery Tabs & Search Input */}
        <PullUpSection delay={80} duration={600} distance={18}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="View toggle between skills and tools"
              className="flex items-center gap-2.5 overflow-x-auto py-1"
            >
              {(
                [
                  { id: 'all', label: 'Complete Compendium' },
                  { id: 'skills', label: 'Disciplines & Skills' },
                  { id: 'tools', label: 'Apparatus & Tools' }
                ] as { id: ViewMode; label: string }[]
              ).map((tab) => {
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setViewMode(tab.id)}
                    className="vintage-tab"
                  >
                    {active && (
                      <span aria-hidden="true" className="text-[10px] text-[#762F32]">
                        ✦
                      </span>
                    )}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Archival Filter Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6C4D35]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills or instruments..."
                aria-label="Filter skills or tools"
                className="stationery-input pl-9 pr-3.5 py-2 text-xs rounded-full"
              />
            </div>
          </div>
        </PullUpSection>

        {noMatches && (
          <div className="paper-inset p-6 text-center font-editorial italic text-sm text-[#6C4D35]">
            No entries matched “{searchQuery}”. Clear the filter to inspect the complete catalogue.
          </div>
        )}

        {/* SECTION 1: SKILLS */}
        {(viewMode === 'all' || viewMode === 'skills') && filteredSkillsCategories.length > 0 && (
          <section className="space-y-4">
            <PullUpSection duration={600} distance={18}>
              <div className="flex items-baseline justify-between pb-1">
                <h2 className="font-display text-xl sm:text-2xl text-[#362015]">
                  I. Disciplines — Matters of Craft
                </h2>
                <span className="font-archive text-[10px] uppercase tracking-widest text-[#6C4D35]">
                  {filteredSkillsCategories.length} Divisions
                </span>
              </div>
            </PullUpSection>

            <div className="space-y-3.5">
              {filteredSkillsCategories.map((category) => {
                const expanded = isExpanded(category.id);
                return (
                  <div
                    key={category.id}
                    className={`paper-catalogue overflow-hidden transition-colors ${
                      expanded ? 'ring-1 ring-[rgba(75,48,33,0.3)]' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={expanded}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="space-y-0.5">
                        <h3 className="font-display text-base sm:text-lg text-[#362015]">
                          {category.name}
                        </h3>
                        <p className="font-editorial text-xs sm:text-sm text-[#6C4D35]">
                          {category.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-archive text-[10px] text-[#7C5E44] tabular-nums hidden sm:inline">
                          {category.skills.length} items
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#6C4D35] transition-transform duration-300 ${
                            expanded ? 'rotate-180 text-[#762F32]' : 'rotate-0'
                          }`}
                        />
                      </div>
                    </button>

                    <div
                      className={`hover-expand-grid ${
                        expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 pt-3 border-t border-dotted border-[rgba(75,48,33,0.24)] bg-[rgba(217,197,164,0.2)]">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4">
                            {category.skills.map((skill, idx) => (
                              <div
                                key={idx}
                                className="pt-2 border-t border-dotted border-[rgba(75,48,33,0.22)] space-y-1"
                              >
                                <div className="font-display text-sm text-[#362015]">
                                  {skill.name}
                                </div>
                                {skill.context && (
                                  <div className="font-editorial text-xs text-[#6C4D35] leading-relaxed">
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

        {viewMode === 'all' &&
          filteredSkillsCategories.length > 0 &&
          filteredToolsCategories.length > 0 && <OrnamentalDivider variant="fleuron" />}

        {/* SECTION 2: TOOLS & TECHNOLOGIES */}
        {(viewMode === 'all' || viewMode === 'tools') && filteredToolsCategories.length > 0 && (
          <section className="space-y-4">
            <PullUpSection duration={600} distance={18}>
              <div className="flex items-baseline justify-between pb-1">
                <h2 className="font-display text-xl sm:text-2xl text-[#362015]">
                  II. Apparatus — Tools &amp; Technologies
                </h2>
                <span className="font-archive text-[10px] uppercase tracking-widest text-[#6C4D35]">
                  {filteredToolsCategories.length} Apparatus Groups
                </span>
              </div>
            </PullUpSection>

            <div className="space-y-3.5">
              {filteredToolsCategories.map((category) => {
                const expanded = isExpanded(category.id);
                return (
                  <div
                    key={category.id}
                    className={`paper-directory overflow-hidden transition-colors ${
                      expanded ? 'ring-1 ring-[rgba(75,48,33,0.3)]' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={expanded}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="space-y-0.5">
                        <h3 className="font-display text-base sm:text-lg text-[#362015]">
                          {category.name}
                        </h3>
                        <p className="font-editorial text-xs sm:text-sm text-[#6C4D35]">
                          {category.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-archive text-[10px] text-[#7C5E44] tabular-nums hidden sm:inline">
                          {category.tools.length} tools
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#6C4D35] transition-transform duration-300 ${
                            expanded ? 'rotate-180 text-[#762F32]' : 'rotate-0'
                          }`}
                        />
                      </div>
                    </button>

                    <div
                      className={`hover-expand-grid ${
                        expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 pt-3 border-t border-dotted border-[rgba(75,48,33,0.24)] bg-[rgba(217,197,164,0.2)]">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4">
                            {category.tools.map((tool, idx) => (
                              <div
                                key={idx}
                                className="pt-2 border-t border-dotted border-[rgba(75,48,33,0.22)] space-y-1"
                              >
                                <div className="font-display text-sm text-[#362015]">
                                  {tool.name}
                                </div>
                                {tool.purpose && (
                                  <div className="font-editorial text-xs text-[#6C4D35] leading-relaxed">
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
