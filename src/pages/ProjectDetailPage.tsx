import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { PullUpSection } from '../components/PullUpSection';
import {
  OrnamentalDivider,
  BotanicalSprig,
  CornerFlourishes,
  PhotoCornerMounts,
  ScallopedLabelButton
} from '../components/VintageOrnaments';
import { NotFoundPage } from './NotFoundPage';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [diagramModalOpen, setDiagramModalOpen] = useState(false);

  useEffect(() => {
    if (!diagramModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDiagramModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [diagramModalOpen]);

  if (!project) {
    return <NotFoundPage />;
  }

  const slides = project.slides || [];
  const liveHref =
    project.liveUrl ||
    (project.slug === 'storytime-for-kids' ? 'https://storytimeforkids.app' : undefined);

  return (
    <article className="py-10 sm:py-14 text-[#4B3021]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12 sm:space-y-14">
        {/* Back Link */}
        <div>
          <Link
            to="/projects"
            className="btn-outline-ink text-xs py-1.5 px-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Archive Index</span>
          </Link>
        </div>

        {/* SECTION A: EDITORIAL HEADER */}
        <PullUpSection duration={650} distance={20}>
          <header className="space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5 font-editorial italic text-sm text-[#762F32]">
                  <BotanicalSprig className="w-4 h-4" />
                  <span>{project.category}</span>
                </span>
                <span className="archive-stamp-olive text-[10px]">
                  {project.status}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#362015] leading-tight text-balance">
                {project.title}
              </h1>

              <p className="font-editorial text-lg sm:text-xl text-[#4B3021] leading-relaxed max-w-3xl">
                {project.summary}
              </p>
            </div>

            {/* Printed Ledger Metadata Strip */}
            <dl className="paper-catalogue p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
                  Role
                </dt>
                <dd className="font-editorial font-semibold text-[#362015] mt-0.5">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
                  Discipline
                </dt>
                <dd className="font-editorial font-semibold text-[#362015] mt-0.5">
                  {project.category.split('·')[0].trim()}
                </dd>
              </div>
              <div>
                <dt className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
                  Status
                </dt>
                <dd className="font-archive text-xs uppercase tracking-[0.08em] text-[#762F32] mt-1">
                  {project.status}
                </dd>
              </div>
            </dl>

            {/* Stationery Action Buttons */}
            {(liveHref || project.repositoryUrl || project.presentationUrl) && (
              <div className="flex flex-wrap items-center gap-4 pt-1">
                {liveHref && (
                  <ScallopedLabelButton href={liveHref} target="_blank" rel="noreferrer">
                    <span>View Live Product</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </ScallopedLabelButton>
                )}
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-ink"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.presentationUrl && (
                  <a
                    href={project.presentationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-ink"
                  >
                    <span>View Full Presentation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}

            {/* Framed Archival Plate for Cover Image / BPMN Diagram */}
            {project.coverImage && (
              <figure className="pt-2 space-y-2.5">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setDiagramModalOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setDiagramModalOpen(true);
                    }
                  }}
                  aria-label={`Examine full resolution plate for ${project.title}`}
                  className="group relative p-3 paper-directory cursor-pointer focus-visible:outline-2 focus-visible:outline-[#762F32] focus-visible:outline-offset-4"
                  title="Click to examine full plate"
                >
                  <PhotoCornerMounts />
                  <div className="w-full h-64 sm:h-80 md:h-[410px] overflow-hidden rounded-[5px] border border-[#4B3021]/24 bg-[#EFE1C6] relative">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      fetchPriority="high"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top vintage-plate"
                    />
                    <div className="absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full bg-[#362015]/92 text-[#F6ECD8] border border-[#F6ECD8]/30 font-archive text-[11px] tracking-[0.06em] inline-flex items-center gap-1.5 shadow-md">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Examine Full Plate</span>
                    </div>
                  </div>
                </div>
                <figcaption className="font-archive text-[11px] tracking-[0.06em] text-[#6C4D35]">
                  Plate I · {project.title} — Select plate to inspect at full resolution
                </figcaption>
              </figure>
            )}
          </header>
        </PullUpSection>

        <OrnamentalDivider variant="floral" />

        {/* SECTION B: CONTEXT & PROBLEM */}
        <PullUpSection duration={650} distance={20}>
          <section className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
            <div className="md:col-span-4 space-y-1">
              <div className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32]">
                01 · Context &amp; Problem
              </div>
              <h2 className="font-display text-2xl text-[#362015]">
                The Core Challenge
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="editorial-dropcap font-editorial text-base sm:text-[17px] text-[#4B3021] leading-relaxed">
                {project.problem}
              </p>
            </div>
          </section>
        </PullUpSection>

        <OrnamentalDivider variant="dotted" />

        {/* SECTION C: APPROACH */}
        <PullUpSection duration={650} distance={20}>
          <section className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
            <div className="md:col-span-4 space-y-1">
              <div className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32]">
                02 · Methodology
              </div>
              <h2 className="font-display text-2xl text-[#362015]">
                Approach &amp; Execution
              </h2>
            </div>
            <ol className="md:col-span-8 divide-y divide-dotted divide-[#4B3021]/28">
              {project.approach.map((step, idx) => (
                <li key={idx} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-4">
                  <span className="font-archive text-xs text-[#762F32] pt-1 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <p className="font-editorial text-[15px] sm:text-base text-[#4B3021] leading-relaxed">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </PullUpSection>

        <OrnamentalDivider variant="fleuron" />

        {/* SECTION D: SOLUTION & DECISIONS */}
        <PullUpSection duration={650} distance={20}>
          <section className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
            <div className="md:col-span-4 space-y-1">
              <div className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32]">
                03 · Decisions &amp; Solution
              </div>
              <h2 className="font-display text-2xl text-[#362015]">
                Architecture &amp; Trade-Offs
              </h2>
            </div>
            <div className="md:col-span-8 space-y-6">
              <p className="font-editorial text-base sm:text-[17px] text-[#4B3021] leading-relaxed">
                {project.solution}
              </p>
              <div className="p-5 sm:p-6 paper-notebook space-y-3">
                <h3 className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32]">
                  Key Trade-Offs &amp; Decisions
                </h3>
                <ul className="space-y-2.5 font-editorial text-[15px] text-[#4B3021] leading-relaxed">
                  {project.decisions.map((decision, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-archive text-xs text-[#762F32] mt-1 shrink-0">✦</span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </PullUpSection>

        {/* EMBEDDED SLIDES (FOR PRESENTATIONS LIKE SWOOP) */}
        {slides.length > 0 && (
          <>
            <OrnamentalDivider variant="dotted" />
            <PullUpSection duration={650} distance={20}>
              <section className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="font-archive text-xs uppercase tracking-[0.1em] text-[#762F32]">
                    Assessment Deck Folio ({activeSlideIndex + 1} / {slides.length})
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveSlideIndex((prev) => Math.max(0, prev - 1))}
                      disabled={activeSlideIndex === 0}
                      className="btn-outline-ink p-2"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideIndex((prev) => Math.min(slides.length - 1, prev + 1))
                      }
                      disabled={activeSlideIndex === slides.length - 1}
                      className="btn-outline-ink p-2"
                      aria-label="Next slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="relative p-6 sm:p-7 paper-directory space-y-3 min-h-[215px] flex flex-col justify-between">
                  <CornerFlourishes className="text-[#4B3021]/30" />
                  <div className="space-y-2">
                    <h3 className="font-display text-xl text-[#362015]">
                      {slides[activeSlideIndex].title}
                    </h3>
                    <p className="font-editorial italic text-sm text-[#6C4D35]">
                      {slides[activeSlideIndex].notes}
                    </p>
                    {slides[activeSlideIndex].bullets && (
                      <ul className="pt-2 space-y-2 font-editorial text-sm text-[#4B3021]">
                        {slides[activeSlideIndex].bullets!.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <span className="font-archive text-xs text-[#762F32] mt-0.5">—</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="pt-3 border-t border-dotted border-[#4B3021]/28 font-archive text-[11px] text-[#6C4D35] tabular-nums">
                    Plate {activeSlideIndex + 1} of {slides.length} · Defended in formal assessment
                  </div>
                </div>
              </section>
            </PullUpSection>
          </>
        )}

        <OrnamentalDivider variant="double" />

        {/* SECTION E: EVIDENCE & DELIVERABLES */}
        <PullUpSection duration={650} distance={20}>
          <section className="space-y-5">
            <div className="space-y-1">
              <div className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32]">
                04 · Tangible Artifacts
              </div>
              <h2 className="font-display text-2xl text-[#362015]">
                Evidence &amp; Deliverables
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {project.evidence.map((item, idx) => (
                <div key={idx} className="p-5 paper-catalogue paper-layered space-y-2">
                  <div className="font-archive text-[11px] uppercase tracking-[0.09em] text-[#762F32]">
                    {item.label}
                  </div>
                  <p className="font-editorial text-sm text-[#4B3021] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </PullUpSection>

        <OrnamentalDivider variant="dotted" />

        {/* SECTION F: OUTCOMES & REFLECTION */}
        <PullUpSection duration={650} distance={20}>
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-1">
                <div className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32]">
                  05 · Verified Outcomes
                </div>
                <h2 className="font-display text-2xl text-[#362015]">
                  Results
                </h2>
              </div>
              <ul className="space-y-2.5 font-editorial text-[15px] text-[#4B3021] leading-relaxed">
                {project.outcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-archive text-xs text-[#5E5B40] mt-1 shrink-0">✓</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 relative p-6 paper-dossier space-y-2.5">
              <CornerFlourishes className="text-[#4B3021]/30" />
              <div className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32]">
                Margin Reflection
              </div>
              <p className="font-editorial italic text-[15px] text-[#362015] leading-relaxed">
                “{project.reflections}”
              </p>
            </div>
          </section>
        </PullUpSection>

        <OrnamentalDivider variant="fleuron" />

        {/* Bottom Navigation */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <Link to="/projects" className="btn-outline-ink">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Archive Index</span>
          </Link>

          <Link
            to="/approach-skills"
            className="font-editorial italic text-sm text-[#4B3021] archive-link"
          >
            Explore Approach &amp; Skills →
          </Link>
        </div>
      </div>

      {/* Fullscreen Plate Lightbox */}
      {diagramModalOpen && project.coverImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="plate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#23150E]/88 backdrop-blur-xs"
          onClick={() => setDiagramModalOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[92vh] paper-catalogue overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#4B3021]/25 bg-[#E4D2B0]/90">
              <div
                id="plate-modal-title"
                className="font-archive text-xs uppercase tracking-[0.08em] text-[#362015] truncate pr-4"
              >
                {project.title} — Full Resolution Plate
              </div>
              <button
                type="button"
                onClick={() => setDiagramModalOpen(false)}
                className="p-1.5 rounded-full border border-[#4B3021]/30 text-[#4B3021] hover:border-[#762F32] hover:text-[#762F32] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#762F32] focus-visible:outline-offset-2"
                aria-label="Close plate viewer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4 sm:p-6 bg-[#FAF4E8] flex items-center justify-center">
              <img
                src={project.coverImage}
                alt={project.title}
                decoding="async"
                className="max-w-full max-h-[80vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </article>
  );
};
