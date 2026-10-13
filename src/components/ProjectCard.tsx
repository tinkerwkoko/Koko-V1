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
        return <FileCode2 className="w-4 h-4 text-neutral-300" />;
      case 'diagram':
        return <Network className="w-4 h-4 text-neutral-300" />;
      case 'workflow':
        return <Layers className="w-4 h-4 text-neutral-300" />;
      case 'research':
        return <Sparkles className="w-4 h-4 text-neutral-300" />;
      default:
        return <BookOpen className="w-4 h-4 text-neutral-300" />;
    }
  };

  return (
    <article className="group relative bg-[#0A0A0A] border border-[#1C1C1C] rounded-lg overflow-hidden hover:border-[#333333] transition-all duration-300 flex flex-col">
      {/* Visual Header / Cover Image that animates on hover */}
      <div className="relative h-44 sm:h-56 w-full overflow-hidden bg-[#121212]">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={`${project.title} interface showcase`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.88] group-hover:brightness-100"
          />
        ) : (
          <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-[#121212] to-[#0A0A0A]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-neutral-400">{project.status}</span>
              {getVisualIcon()}
            </div>
            <div className="text-sm font-semibold text-white">{project.title}</div>
          </div>
        )}

        {/* Subtle gradient vignette to blend image with card content */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/30 pointer-events-none" />

        {/* Top Floating Meta on Image */}
        <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-3 sm:left-3 sm:right-3 flex items-center justify-between text-xs font-mono text-neutral-200 pointer-events-none drop-shadow-md">
          <span className="bg-black/85 px-2 py-0.5 rounded text-[10px] sm:text-[11px] text-white">
            {project.status}
          </span>
          {project.timeframe && (
            <span className="bg-black/85 px-2 py-0.5 rounded text-[10px] sm:text-[11px] text-neutral-300 tabular-nums">
              {project.timeframe}
            </span>
          )}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Category */}
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
            {project.category}
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold text-white tracking-tight group-hover:text-neutral-100 transition-colors">
            {project.title}
          </h3>

          {/* One-sentence description */}
          <p className="text-sm text-neutral-400 leading-relaxed pt-1">
            {project.summary}
          </p>

          {/* Key Evidence / Deliverable */}
          {project.evidence && project.evidence.length > 0 && (
            <div className="pt-3 border-t border-[#1C1C1C] text-xs space-y-0.5">
              <span className="text-neutral-500 font-mono text-[11px] block uppercase tracking-wider">
                Key Deliverable:
              </span>
              <span className="text-neutral-300">
                {project.evidence[0].description}
              </span>
            </div>
          )}
        </div>

        {/* Action button - tactile, alive, no glassmorphism */}
        <div className="pt-3">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-xs font-medium text-white hover:text-neutral-300 py-1 transition-colors group-hover:underline underline-offset-4"
          >
            <span>Explore case study</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
};
