import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import {
  workingStages,
  disciplineGroups,
  instrumentGroups
} from '../data/approachSkills';
import { PullUpSection } from '../components/PullUpSection';
import { scrollToElement } from '../components/SmoothScroll';
import {
  OrnamentalDivider,
  BotanicalSprig,
  CornerFlourishes
} from '../components/VintageOrnaments';

const sectionIndex = [
  { id: 'how-i-work', numeral: 'I', label: 'How I Work' },
  { id: 'disciplines-skills', numeral: 'II', label: 'Disciplines & Skills' },
  { id: 'apparatus-instruments', numeral: 'III', label: 'Apparatus & Instruments' }
] as const;

export const ApproachSkillsPage: React.FC = () => {
  // Open only the first discipline division by default; the rest start collapsed
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(disciplineGroups.map((group, idx) => [group.id, idx === 0]))
  );
  const [activeSection, setActiveSection] = useState<string>('how-i-work');

  useEffect(() => {
    const elements = sectionIndex
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const allExpanded = disciplineGroups.every((group) => openGroups[group.id]);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllGroups = () => {
    const nextState = !allExpanded;
    setOpenGroups(Object.fromEntries(disciplineGroups.map((group) => [group.id, nextState])));
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setActiveSection(id);
    window.history.replaceState(null, '', `#${id}`);
    scrollToElement(id, -88);
  };

  return (
    <div className="py-10 md:py-16 text-[#4B3021]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12 sm:space-y-14">
        {/* Compact Page Header */}
        <PullUpSection duration={650} distance={20}>
          <header className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 font-archive text-[11px] tracking-[0.13em] uppercase text-[#762F32]">
              <BotanicalSprig className="w-4 h-4" />
              <span>Folio IV · Method &amp; Reference</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#362015] leading-[1.08]">
              Approach &amp; Skills
            </h1>
          </header>
        </PullUpSection>

        {/* Restrained In-Page Contents Index */}
        <nav
          aria-label="Approach and Skills sections"
          className="border-y border-dotted border-[#4B3021]/30 py-3.5"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            <span className="font-archive text-[10.5px] tracking-[0.14em] uppercase text-[#6C4D35] select-none">
              Contents
            </span>
            <ol className="flex flex-wrap items-center gap-x-5 sm:gap-x-7 gap-y-2">
              {sectionIndex.map((item) => {
                const isCurrent = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleAnchorClick(e, item.id)}
                      className={`inline-flex items-baseline gap-1.5 font-editorial text-sm sm:text-[15px] transition-colors rounded-xs focus-visible:outline-2 focus-visible:outline-[#762F32] focus-visible:outline-offset-4 ${
                        isCurrent
                          ? 'text-[#762F32] font-semibold underline underline-offset-4 decoration-[#762F32]/55'
                          : 'text-[#4B3021] hover:text-[#762F32]'
                      }`}
                    >
                      <span className="font-archive text-[11px] text-[#762F32]/85">
                        {item.numeral}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>

        {/* SECTION I: HOW I WORK */}
        <section id="how-i-work" className="scroll-mt-24 space-y-8">
          <PullUpSection duration={600} distance={18}>
            <div className="max-w-3xl space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl text-[#362015] leading-tight">
                I. How I Work
              </h2>
              <p className="font-display text-lg sm:text-xl text-[#762F32] leading-snug">
                From an unclear problem to a solution a team can deliver.
              </p>
              <p className="font-editorial text-[15px] sm:text-base text-[#4B3021] leading-[1.8]">
                My work begins with understanding the situation. I investigate the underlying problem, establish what needs to change and work with the people responsible for delivering that change.
              </p>
            </div>
          </PullUpSection>

          {/* Five Working Stages — Editorial Ledger Sequence */}
          <ol className="space-y-4">
            {workingStages.map((stage, idx) => (
              <li key={stage.number}>
                <PullUpSection delay={idx * 40} duration={550} distance={16}>
                  <article className="relative paper-directory p-5 sm:p-7">
                    <CornerFlourishes className="text-[#4B3021]/22" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                      {/* Left Column: Stage Number & Heading */}
                      <div className="lg:col-span-4 space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[#762F32]/55 bg-[#762F32]/[0.06] font-archive text-[11px] text-[#762F32] tabular-nums shrink-0">
                            {stage.number}
                          </span>
                          <span className="font-archive text-[10.5px] tracking-[0.12em] uppercase text-[#6C4D35]">
                            Stage {stage.number}
                          </span>
                        </div>
                        <h3 className="font-display text-lg sm:text-xl text-[#362015] leading-snug pt-0.5">
                          <span className="text-[#762F32] font-archive text-sm mr-1.5">
                            {stage.number} ·
                          </span>
                          {stage.title}
                        </h3>
                      </div>

                      {/* Right Column: Narrative & Output Callout */}
                      <div className="lg:col-span-8 space-y-3.5">
                        <p className="font-editorial text-[14.5px] sm:text-[15.5px] text-[#4B3021] leading-[1.78]">
                          {stage.description}
                        </p>
                        <div className="border-l-2 border-[#762F32]/55 bg-[#F6ECD8]/55 px-3.5 py-2.5 font-editorial text-sm text-[#362015] leading-relaxed">
                          <strong className="font-semibold text-[#762F32]">The output:</strong>{' '}
                          {stage.output}
                        </div>
                      </div>
                    </div>
                  </article>
                </PullUpSection>
              </li>
            ))}
          </ol>
        </section>

        <OrnamentalDivider variant="floral" />

        {/* SECTION II: DISCIPLINES & SKILLS */}
        <section id="disciplines-skills" className="scroll-mt-24 space-y-7">
          <PullUpSection duration={600} distance={18}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-display text-2xl sm:text-3xl text-[#362015] leading-tight">
                II. Disciplines &amp; Skills
              </h2>

              <button
                type="button"
                onClick={toggleAllGroups}
                className="self-start sm:self-auto shrink-0 font-archive text-[11px] tracking-[0.09em] uppercase text-[#6C4D35] hover:text-[#762F32] underline underline-offset-4 decoration-[#4B3021]/30 hover:decoration-[#762F32] transition-colors cursor-pointer rounded-xs focus-visible:outline-2 focus-visible:outline-[#762F32] focus-visible:outline-offset-4"
              >
                {allExpanded ? 'Collapse all divisions' : 'Expand all divisions'}
              </button>
            </div>
          </PullUpSection>

          <div className="space-y-5">
            {disciplineGroups.map((group) => {
              const expanded = !!openGroups[group.id];
              const panelId = `discipline-panel-${group.id}`;

              return (
                <article
                  key={group.id}
                  className="paper-catalogue overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    className="w-full px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#4B3021]/[0.025] transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#762F32]"
                  >
                    <h3 className="font-display text-lg sm:text-xl text-[#362015] leading-snug">
                      <span className="font-archive text-sm text-[#762F32] mr-2 tabular-nums">
                        {group.number}.
                      </span>
                      {group.title}
                    </h3>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-archive text-[10.5px] text-[#6C4D35] tabular-nums hidden sm:inline">
                        {group.skills.length} capabilities
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-4 h-4 text-[#6C4D35] transition-transform duration-300 ${
                          expanded ? 'rotate-180 text-[#762F32]' : 'rotate-0'
                        }`}
                      />
                    </div>
                  </button>

                  <div
                    id={panelId}
                    className={`hover-expand-grid ${
                      expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-7 pb-6 pt-4 border-t border-dotted border-[#4B3021]/28 bg-[rgba(217,197,164,0.16)]">
                        <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-3">
                          {group.skills.map((skill) => (
                            <li
                              key={skill.title}
                              className="pt-2.5 border-t border-dotted border-[#4B3021]/22 flex items-baseline gap-2.5 font-editorial text-[14.5px] text-[#362015] leading-snug"
                            >
                              <span
                                aria-hidden="true"
                                className="text-[#762F32]/75 text-[10px] shrink-0"
                              >
                                ✦
                              </span>
                              <span>{skill.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <OrnamentalDivider variant="fleuron" />

        {/* SECTION III: APPARATUS & INSTRUMENTS */}
        <section id="apparatus-instruments" className="scroll-mt-24 space-y-7">
          <PullUpSection duration={600} distance={18}>
            <h2 className="font-display text-2xl sm:text-3xl text-[#362015] leading-tight">
              III. Apparatus &amp; Instruments
            </h2>
          </PullUpSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {instrumentGroups.map((group) => {
              const isWideGroup = group.instruments.length >= 8;

              return (
                <article
                  key={group.id}
                  className={`relative paper-directory p-5 sm:p-6 space-y-4 ${
                    isWideGroup ? 'lg:col-span-2' : ''
                  }`}
                >
                  <CornerFlourishes className="text-[#4B3021]/20" />

                  <div className="border-b border-dotted border-[#4B3021]/28 pb-3">
                    <h3 className="font-display text-lg text-[#362015] leading-snug">
                      <span className="font-archive text-xs text-[#762F32] mr-2 tabular-nums">
                        {group.number}.
                      </span>
                      {group.title}
                    </h3>
                  </div>

                  <dl
                    className={
                      isWideGroup
                        ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-3'
                        : 'divide-y divide-dotted divide-[#4B3021]/20'
                    }
                  >
                    {group.instruments.map((instrument) => (
                      <div
                        key={instrument.name}
                        className={
                          isWideGroup
                            ? 'pt-2.5 border-t border-dotted border-[#4B3021]/20 first:border-t-0 md:first:border-t'
                            : 'py-2.5 first:pt-0 last:pb-0'
                        }
                      >
                        <dt className="inline font-display text-[14px] text-[#362015]">
                          {instrument.name}
                          <span aria-hidden="true" className="text-[#762F32]/80 font-editorial">
                            :
                          </span>
                        </dt>{' '}
                        <dd className="inline font-editorial text-[13.5px] text-[#4B3021] leading-relaxed">
                          {instrument.description}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </section>

        <OrnamentalDivider variant="fleuron" />

        {/* Quiet Archive Cross-Links */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-5 font-editorial italic text-sm">
            <Link to="/experience" className="archive-link text-[#4B3021]">
              Experience →
            </Link>
            <Link to="/education-recognition" className="archive-link text-[#4B3021]">
              Scholastic Record →
            </Link>
          </div>
          <Link to="/contact" className="btn-outline-ink">
            <span>Correspondence</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
