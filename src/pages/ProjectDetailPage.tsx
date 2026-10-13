import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  FileText,
  ChevronLeft,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { projectsData } from '../data/projects';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const slides = project.slides || [];

  return (
    <article className="py-12 md:py-20 bg-black text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back Link */}
        <div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all projects</span>
          </Link>
        </div>

        {/* SECTION A: PROJECT HEADER */}
        <header className="space-y-6 border-b border-[#1C1C1C] pb-10">
          {/* Cover image banner if available */}
          {project.coverImage && (
            <div className="w-full h-64 sm:h-80 rounded-lg overflow-hidden border border-[#1F1F1F] bg-[#0A0A0A] relative">
              <img
                src={project.coverImage}
                alt={project.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            </div>
          )}

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400">
              <span className="text-white uppercase font-medium">{project.category}</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span>{project.status}</span>
              {project.timeframe && (
                <>
                  <span aria-hidden="true" className="text-neutral-600">·</span>
                  <span className="tabular-nums">{project.timeframe}</span>
                </>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              {project.title}
            </h1>
          </div>

          <p className="text-lg sm:text-xl text-neutral-300 leading-relaxed">
            {project.summary}
          </p>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1C1C1C] text-xs">
            <div>
              <span className="text-neutral-500 font-mono uppercase tracking-wider block">Role</span>
              <span className="text-white font-medium mt-0.5 block">{project.role}</span>
            </div>
            {project.timeframe && (
              <div>
                <span className="text-neutral-500 font-mono uppercase tracking-wider block">Timeline</span>
                <span className="text-white font-medium mt-0.5 block tabular-nums">{project.timeframe}</span>
              </div>
            )}
          </div>

          {/* Action Links - tactile buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-black bg-white hover:bg-neutral-200 active:scale-[0.98] rounded transition-all cursor-pointer shadow-sm"
              >
                <span>Live Project / Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0D0D0D] border border-[#2B2B2B] hover:border-neutral-400 active:scale-[0.98] rounded transition-all cursor-pointer"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source Code</span>
              </a>
            )}
            {project.presentationUrl && (
              <a
                href={project.presentationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0D0D0D] border border-[#2B2B2B] hover:border-neutral-400 active:scale-[0.98] rounded transition-all cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Full Presentation ↗</span>
              </a>
            )}
          </div>
        </header>

        {/* SECTION B: CONTEXT AND PROBLEM */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Context & The Core Problem
          </h2>
          <p className="text-base text-neutral-300 leading-relaxed">
            {project.problem}
          </p>
        </section>

        {/* SECTION C: MY APPROACH */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            My Approach
          </h2>
          <div className="space-y-3">
            {project.approach.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-4 bg-[#0A0A0A] border border-[#1C1C1C] rounded"
              >
                <span className="text-xs font-mono text-neutral-400 pt-0.5 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <p className="text-sm text-neutral-300 leading-relaxed flex-1">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION D: SOLUTION & DECISIONS */}
        <section className="space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Solution & Architectural Decisions
          </h2>
          <p className="text-base text-neutral-300 leading-relaxed">
            {project.solution}
          </p>

          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              Key Trade-Offs & Decisions
            </h3>
            <ul className="space-y-2 text-sm text-neutral-300">
              {project.decisions.map((decision, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-white pt-1">▪</span>
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* EMBEDDED SLIDES (FOR PRESENTATIONS LIKE ENERGYIQ & SWOOP) */}
        {slides.length > 0 && (
          <section className="space-y-4 p-6 bg-[#0A0A0A] border border-[#1C1C1C] rounded">
            <div className="flex items-center justify-between pb-3 border-b border-[#1C1C1C]">
              <div className="text-xs font-mono uppercase tracking-wider text-white">
                Interactive Deck Preview ({activeSlideIndex + 1} / {slides.length})
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveSlideIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeSlideIndex === 0}
                  className="p-1.5 text-neutral-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setActiveSlideIndex((prev) => Math.min(slides.length - 1, prev + 1))
                  }
                  disabled={activeSlideIndex === slides.length - 1}
                  className="p-1.5 text-neutral-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Current Slide Display */}
            <div className="min-h-[220px] bg-[#121212] border border-[#222222] rounded p-6 flex flex-col justify-between">
              <div>
                <h4 className="text-base font-semibold text-white">
                  {slides[activeSlideIndex].title}
                </h4>
                <p className="text-xs text-neutral-400 mt-1 font-mono">
                  {slides[activeSlideIndex].notes}
                </p>
                {slides[activeSlideIndex].bullets && (
                  <ul className="mt-4 space-y-2 text-xs text-neutral-300">
                    {slides[activeSlideIndex].bullets!.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="text-white">▪</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="pt-4 mt-4 border-t border-[#1C1C1C] text-[11px] text-neutral-500 font-mono">
                Slide {activeSlideIndex + 1} of {slides.length} · Defended in assessment
              </div>
            </div>
          </section>
        )}

        {/* SECTION E: EVIDENCE & ARTIFACTS */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Evidence & Deliverables
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {project.evidence.map((item, idx) => (
              <div
                key={idx}
                className="p-4 bg-[#0A0A0A] border border-[#1C1C1C] rounded space-y-1.5"
              >
                <div className="text-xs font-mono uppercase tracking-wider text-white">
                  {item.label}
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION F: RESULTS & REFLECTIONS */}
        <section className="space-y-6 border-t border-[#1C1C1C] pt-10">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Verified Outcomes & Reflection
          </h2>

          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              Verified Results
            </h3>
            <ul className="space-y-2 text-sm text-neutral-300">
              {project.outcomes.map((outcome, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 bg-[#0A0A0A] border border-[#1C1C1C] rounded">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white mb-2">
              System Reflection
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed italic">
              "{project.reflections}"
            </p>
          </div>
        </section>

        {/* Bottom Navigation */}
        <div className="pt-8 border-t border-[#1C1C1C] flex items-center justify-between">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Project Library</span>
          </Link>

          <Link
            to="/skills-tools"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
          >
            <span>View Related Skills & Tools →</span>
          </Link>
        </div>
      </div>
    </article>
  );
};
