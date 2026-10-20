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
import { PullUpSection } from '../components/PullUpSection';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const slides = project.slides || [];

  return (
    <article className="py-12 md:py-20 bg-[#F8F2EF] dark:bg-[#0C0C0C] text-[#4A3540] dark:text-neutral-100 min-h-screen transition-colors duration-200">
      <div className="max-w-5xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back Link */}
        <div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-heading dark:font-sans font-medium text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all projects</span>
          </Link>
        </div>

        {/* SECTION A: PROJECT HEADER with Pull Up */}
        <PullUpSection duration={750} distance={36}>
          <header className="space-y-6 border-b border-[#E4D0D9] dark:border-[#1C1C1C] pb-10">
            {/* Cover image banner if available */}
            {project.coverImage && (
              <div className="w-full h-64 sm:h-80 md:h-96 rounded-2xl sm:rounded-3xl dark:rounded overflow-hidden border border-[#E4D0D9] dark:border-[#1F1F1F] bg-[#F1E7E6] dark:bg-[#0A0A0A] relative shadow-[0_8px_30px_rgba(74,53,64,0.05)] dark:shadow-none">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FFFCFA]/40 dark:from-black via-transparent to-transparent pointer-events-none" />
              </div>
            )}

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-heading dark:font-mono">
                <span className="px-3 py-1 rounded-full dark:rounded bg-[#EADCE4] dark:bg-[#1C1C1C] text-[#452D3E] dark:text-white font-semibold uppercase tracking-wider text-[11px]">
                  {project.category}
                </span>
                <span className="px-3 py-1 rounded-full dark:rounded bg-[#FFFCFA] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#222222] text-[#6B5261] dark:text-neutral-300 font-medium">
                  {project.status}
                </span>
                {project.timeframe && (
                  <span className="px-3 py-1 rounded-full dark:rounded bg-[#FFFCFA] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#222222] text-[#6B5261] dark:text-neutral-300 font-mono tabular-nums">
                    {project.timeframe}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                {project.title}
              </h1>
            </div>

            <p className="text-lg sm:text-xl font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed max-w-4xl">
              {project.summary}
            </p>

            {/* Role & Context Meta */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-5 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl dark:rounded shadow-[0_8px_30px_rgba(74,53,64,0.04)] dark:shadow-none text-xs">
              <div>
                <span className="text-[#85697A] dark:text-neutral-500 font-heading dark:font-mono uppercase tracking-wider text-[10px] sm:text-[11px] block">
                  Role
                </span>
                <span className="text-[#4A3540] dark:text-white font-heading dark:font-sans font-semibold text-sm mt-0.5 block">
                  {project.role}
                </span>
              </div>
              <div>
                <span className="text-[#85697A] dark:text-neutral-500 font-heading dark:font-mono uppercase tracking-wider text-[10px] sm:text-[11px] block">
                  Discipline
                </span>
                <span className="text-[#4A3540] dark:text-white font-heading dark:font-sans font-semibold text-sm mt-0.5 block">
                  {project.category.split('·')[0].trim()}
                </span>
              </div>
              {project.timeframe && (
                <div>
                  <span className="text-[#85697A] dark:text-neutral-500 font-heading dark:font-mono uppercase tracking-wider text-[10px] sm:text-[11px] block">
                    Timeline
                  </span>
                  <span className="text-[#4A3540] dark:text-white font-mono font-medium text-sm mt-0.5 block tabular-nums">
                    {project.timeframe}
                  </span>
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-heading dark:font-sans font-semibold text-[#38232F] bg-[#D9BFCC] hover:bg-[#CFB0C0] dark:text-black dark:bg-white dark:hover:bg-neutral-200 active:scale-[0.98] rounded-full dark:rounded transition-all cursor-pointer shadow-xs"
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-heading dark:font-sans font-medium text-[#4A3540] bg-[#FFFCFA] border border-[#E4D0D9] hover:bg-[#F5ECE9] hover:border-[#D9BFCC] dark:text-white dark:bg-[#0D0D0D] dark:border-[#2B2B2B] dark:hover:border-neutral-400 active:scale-[0.98] rounded-full dark:rounded transition-all cursor-pointer shadow-xs"
                >
                  <Github className="w-3.5 h-3.5 text-[#85697A] dark:text-neutral-400" />
                  <span>Source Code</span>
                </a>
              )}
              {project.presentationUrl && (
                <a
                  href={project.presentationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-heading dark:font-sans font-medium text-[#4A3540] bg-[#FFFCFA] border border-[#E4D0D9] hover:bg-[#F5ECE9] hover:border-[#D9BFCC] dark:text-white dark:bg-[#0D0D0D] dark:border-[#2B2B2B] dark:hover:border-neutral-400 active:scale-[0.98] rounded-full dark:rounded transition-all cursor-pointer shadow-xs"
                >
                  <FileText className="w-3.5 h-3.5 text-[#85697A] dark:text-neutral-400" />
                  <span>View Full Presentation ↗</span>
                </a>
              )}
            </div>
          </header>
        </PullUpSection>

        {/* SECTION B: CONTEXT AND PROBLEM */}
        <PullUpSection duration={700} distance={30}>
          <section className="space-y-4 p-6 sm:p-8 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded shadow-[0_8px_30px_rgba(74,53,64,0.05)] dark:shadow-none">
            <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
              BACKGROUND & IMPETUS
            </div>
            <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
              Context & The Core Problem
            </h2>
            <p className="text-base sm:text-lg font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
              {project.problem}
            </p>
          </section>
        </PullUpSection>

        {/* SECTION C: MY APPROACH */}
        <PullUpSection duration={700} distance={32}>
          <section className="space-y-4">
            <div>
              <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                METHODOLOGY & EXECUTION
              </div>
              <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1">
                My Approach
              </h2>
            </div>
            <div className="space-y-3">
              {project.approach.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-5 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl dark:rounded hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_4px_20px_rgba(74,53,64,0.03)] dark:shadow-none transition-all"
                >
                  <span className="w-7 h-7 rounded-full dark:rounded-none bg-[#F1E7E6] dark:bg-transparent flex items-center justify-center text-xs font-mono font-semibold text-[#4A3540] dark:text-white shrink-0 mt-0.5 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm sm:text-base font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed flex-1">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </PullUpSection>

        {/* SECTION D: SOLUTION & DECISIONS */}
        <PullUpSection duration={750} distance={32}>
          <section className="space-y-6 p-6 sm:p-8 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded shadow-[0_8px_30px_rgba(74,53,64,0.05)] dark:shadow-none">
            <div className="space-y-2">
              <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                SYSTEM ARCHITECTURE
              </div>
              <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white">
                Solution & Architectural Decisions
              </h2>
            </div>
            <p className="text-base sm:text-lg font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed">
              {project.solution}
            </p>

            <div className="space-y-3 pt-3 border-t border-[#EBDCE3] dark:border-[#1C1C1C]">
              <h3 className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                Key Trade-Offs & Decisions
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base font-body dark:font-sans text-[#6B5261] dark:text-neutral-300">
                {project.decisions.map((decision, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full dark:rounded-none bg-[#D9BFCC] dark:bg-white mt-2 shrink-0" />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </PullUpSection>

        {/* EMBEDDED SLIDES (FOR PRESENTATIONS LIKE ENERGYIQ & SWOOP) */}
        {slides.length > 0 && (
          <PullUpSection duration={750} distance={36}>
            <section className="space-y-4 p-6 sm:p-8 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded shadow-[0_8px_30px_rgba(74,53,64,0.05)] dark:shadow-none">
              <div className="flex items-center justify-between pb-3 border-b border-[#EBDCE3] dark:border-[#1C1C1C]">
                <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#4A3540] dark:text-white font-semibold">
                  Interactive Deck Preview ({activeSlideIndex + 1} / {slides.length})
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveSlideIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activeSlideIndex === 0}
                    className="p-1.5 text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white bg-[#F1E7E6] dark:bg-[#141414] rounded-full dark:rounded disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveSlideIndex((prev) => Math.min(slides.length - 1, prev + 1))
                    }
                    disabled={activeSlideIndex === slides.length - 1}
                    className="p-1.5 text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white bg-[#F1E7E6] dark:bg-[#141414] rounded-full dark:rounded disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Current Slide Display */}
              <div className="min-h-[220px] bg-[#F8F2EF] dark:bg-[#121212] border border-[#E4D0D9] dark:border-[#222222] rounded-xl dark:rounded p-6 flex flex-col justify-between">
                <div>
                  <h4 className="text-base sm:text-lg font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
                    {slides[activeSlideIndex].title}
                  </h4>
                  <p className="text-xs text-[#85697A] dark:text-neutral-400 mt-1 font-mono">
                    {slides[activeSlideIndex].notes}
                  </p>
                  {slides[activeSlideIndex].bullets && (
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-300">
                      {slides[activeSlideIndex].bullets!.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full dark:rounded-none bg-[#D9BFCC] dark:bg-white mt-1.5 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="pt-4 mt-4 border-t border-[#EBDCE3] dark:border-[#1C1C1C] text-[11px] text-[#85697A] dark:text-neutral-500 font-mono">
                  Slide {activeSlideIndex + 1} of {slides.length} · Defended in assessment
                </div>
              </div>
            </section>
          </PullUpSection>
        )}

        {/* SECTION E: EVIDENCE & ARTIFACTS */}
        <PullUpSection duration={750} distance={32}>
          <section className="space-y-4">
            <div>
              <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                TANGIBLE DELIVERABLES
              </div>
              <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1">
                Evidence & Deliverables
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {project.evidence.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl dark:rounded space-y-2 hover:border-[#D9BFCC] dark:hover:border-[#2C2C2C] shadow-[0_4px_20px_rgba(74,53,64,0.03)] dark:shadow-none transition-all"
                >
                  <div className="text-xs font-heading dark:font-mono font-semibold uppercase tracking-wider text-[#4A3540] dark:text-white">
                    {item.label}
                  </div>
                  <p className="text-xs sm:text-sm font-body dark:font-sans text-[#6B5261] dark:text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </PullUpSection>

        {/* SECTION F: RESULTS & REFLECTIONS */}
        <PullUpSection duration={750} distance={36}>
          <section className="space-y-6 border-t border-[#E4D0D9] dark:border-[#1C1C1C] pt-10">
            <div>
              <div className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                IMPACT & INSIGHTS
              </div>
              <h2 className="text-xl sm:text-2xl font-heading dark:font-sans font-bold tracking-tight text-[#4A3540] dark:text-white mt-1">
                Verified Outcomes & Reflection
              </h2>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#85697A] dark:text-neutral-400">
                Verified Results
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base font-body dark:font-sans text-[#6B5261] dark:text-neutral-300">
                {project.outcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#204B3B] dark:text-white shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-[#F6DDD3]/50 dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded">
              <h3 className="text-xs font-heading dark:font-mono uppercase tracking-wider text-[#5A3528] dark:text-white mb-2 font-semibold">
                System Reflection
              </h3>
              <p className="text-sm sm:text-base font-body dark:font-sans text-[#5A3528] dark:text-neutral-300 leading-relaxed italic">
                "{project.reflections}"
              </p>
            </div>
          </section>
        </PullUpSection>

        {/* Bottom Navigation */}
        <PullUpSection duration={650} distance={20}>
          <div className="pt-8 border-t border-[#E4D0D9] dark:border-[#1C1C1C] flex items-center justify-between flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-heading dark:font-sans font-medium text-[#85697A] hover:text-[#4A3540] dark:text-neutral-400 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Project Library</span>
            </Link>

            <Link
              to="/skills-tools"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading dark:font-sans font-semibold text-[#4A3540] hover:text-[#6B4B5C] dark:text-neutral-300 dark:hover:text-white transition-colors"
            >
              <span>View Related Skills & Tools →</span>
            </Link>
          </div>
        </PullUpSection>
      </div>
    </article>
  );
};
