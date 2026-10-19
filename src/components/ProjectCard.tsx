import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, FileCode2, Network, Sparkles, BookOpen } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const getVisualIcon = () => {
    switch (project.accentVisual) {
      case 'code':
        return <FileCode2 className="w-4 h-4 text-[#85697A] dark:text-neutral-300" />;
      case 'diagram':
        return <Network className="w-4 h-4 text-[#85697A] dark:text-neutral-300" />;
      case 'workflow':
        return <Layers className="w-4 h-4 text-[#85697A] dark:text-neutral-300" />;
      case 'research':
        return <Sparkles className="w-4 h-4 text-[#85697A] dark:text-neutral-300" />;
      default:
        return <BookOpen className="w-4 h-4 text-[#85697A] dark:text-neutral-300" />;
    }
  };

  return (
    <article className="group relative bg-[#FFFCFA] dark:bg-[#0A0A0A] border border-[#E4D0D9] dark:border-[#1C1C1C] rounded-2xl sm:rounded-3xl dark:rounded overflow-hidden hover:border-[#D9BFCC] dark:hover:border-[#333333] shadow-[0_8px_30px_rgba(74,53,64,0.05)] hover:shadow-[0_16px_36px_rgba(74,53,64,0.09)] dark:shadow-none hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Visual Header / Cover Image that animates on hover */}
      <div className="relative h-44 sm:h-56 w-full overflow-hidden bg-[#F1E7E6] dark:bg-[#121212]">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={`${project.title} interface showcase`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.96] dark:brightness-[0.88] group-hover:brightness-100"
          />
        ) : (
          <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-[#F5ECE9] to-[#EBDCE3] dark:from-[#121212] dark:to-[#0A0A0A]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-heading dark:font-mono font-medium text-[#85697A] dark:text-neutral-400">
                {project.status}
              </span>
              {getVisualIcon()}
            </div>
            <div className="text-base font-heading dark:font-sans font-semibold text-[#4A3540] dark:text-white">
              {project.title}
            </div>
          </div>
        )}

        {/* Subtle gradient vignette to blend image with card content in dark mode */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFFCFA]/40 dark:from-[#0A0A0A] via-transparent to-transparent pointer-events-none" />

        {/* Top Floating Meta on Image with rounded pill badges in light mode, clean boxes in dark mode */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs pointer-events-none">
          <span className="bg-[#FFFCFA]/95 dark:bg-black/90 text-[#4A3540] dark:text-white border border-[#E4D0D9] dark:border-[#222222] px-2.5 py-0.5 rounded-full dark:rounded text-[10px] sm:text-[11px] font-heading dark:font-mono font-medium shadow-sm backdrop-blur-sm">
            {project.status}
          </span>
          {project.timeframe && (
            <span className="bg-[#FFFCFA]/95 dark:bg-black/90 text-[#6B5261] dark:text-neutral-300 border border-[#E4D0D9] dark:border-[#222222] px-2.5 py-0.5 rounded-full dark:rounded text-[10px] sm:text-[11px] font-mono tabular-nums shadow-sm backdrop-blur-sm">
              {project.timeframe}
            </span>
          )}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Category */}
          <div className="text-xs font-heading dark:font-mono font-medium text-[#85697A] dark:text-neutral-400 uppercase tracking-wider">
            {project.category}
          </div>

          {/* Title */}
          <h3 className="text-xl font-heading dark:font-sans font-bold text-[#4A3540] dark:text-white tracking-tight group-hover:text-[#6B4B5C] dark:group-hover:text-neutral-200 transition-colors">
            {project.title}
          </h3>

          {/* One-sentence description */}
          <p className="text-[15px] font-body dark:font-sans text-[#6B5261] dark:text-neutral-300 leading-relaxed pt-1">
            {project.summary}
          </p>

          {/* Key Evidence / Deliverable */}
          {project.evidence && project.evidence.length > 0 && (
            <div className="pt-3 border-t border-[#EBDCE3] dark:border-[#1C1C1C] text-xs space-y-1">
              <span className="text-[#85697A] dark:text-neutral-500 font-heading dark:font-mono text-[11px] block uppercase tracking-wider">
                Key Deliverable
              </span>
              <span className="text-[#4A3540] dark:text-neutral-300 font-body dark:font-sans text-[14px]">
                {project.evidence[0].description}
              </span>
            </div>
          )}
        </div>

        {/* Action button */}
        <div className="pt-2">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-heading dark:font-mono font-semibold text-[#4A3540] hover:text-[#6B4B5C] dark:text-white dark:hover:text-neutral-300 py-1.5 transition-colors group-hover:underline underline-offset-4"
          >
            <span>Explore case study</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
};
