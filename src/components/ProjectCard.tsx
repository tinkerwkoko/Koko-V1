import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Layers, FileCode2, Network, Sparkles, BookOpen } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const getVisualIcon = () => {
    switch (project.accentVisual) {
      case 'code':
        return <FileCode2 className="w-6 h-6 text-neutral-500 dark:text-neutral-400" />;
      case 'diagram':
        return <Network className="w-6 h-6 text-neutral-500 dark:text-neutral-400" />;
      case 'workflow':
        return <Layers className="w-6 h-6 text-neutral-500 dark:text-neutral-400" />;
      case 'research':
        return <Sparkles className="w-6 h-6 text-neutral-500 dark:text-neutral-400" />;
      default:
        return <BookOpen className="w-6 h-6 text-neutral-500 dark:text-neutral-400" />;
    }
  };

  const isLiveProduct =
    Boolean(project.liveUrl) ||
    project.status === 'Live product' ||
    project.status === 'Live demo';

  const liveHref =
    project.liveUrl ||
    (project.slug === 'storytime-for-kids' ? 'https://storytimeforkids.app' : undefined);

  return (
    <article className="group relative bg-white dark:bg-[#141416] border border-[#E5E0DB] dark:border-[#242426] rounded-2xl overflow-hidden hover:border-[#C4B7BF] dark:hover:border-[#3E3E42] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.08)] dark:shadow-none transition-all duration-300 flex flex-col h-full">
      {/* Visual Header / Cover Image */}
      <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-[#F4F0EC] dark:bg-[#1A1A1C] border-b border-[#EAE5DF] dark:border-[#222224]">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={`${project.title} showcase`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#F7F3EE] to-[#EDE7DF] dark:from-[#1A1A1D] dark:to-[#121214] relative">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase">
                {project.category.split('·')[0].trim()}
              </span>
              <div className="p-2 rounded-lg bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/5">
                {getVisualIcon()}
              </div>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                {project.title}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Content Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-2.5">
          {/* Category Eyebrow */}
          <div className="text-xs font-mono font-semibold tracking-wider text-[#9C4B6E] dark:text-[#E8A5C0] uppercase">
            {project.category}
          </div>

          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-[#8D4164] dark:group-hover:text-pink-200 transition-colors">
            <Link to={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>

          {/* Generous, high-legibility description */}
          <p className="text-[15px] sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
            {project.summary}
          </p>

          {/* Key Deliverable / Evidence */}
          {project.evidence && project.evidence.length > 0 && (
            <div className="pt-3 border-t border-[#EAE5DF] dark:border-[#222224] flex items-start gap-2.5 text-xs sm:text-sm">
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400 shrink-0 pt-0.5 font-semibold">
                Deliverable:
              </span>
              <span className="text-neutral-800 dark:text-neutral-200 font-medium">
                {project.evidence[0].description}
              </span>
            </div>
          )}
        </div>

        {/* Action Row */}
        <div className="pt-4 border-t border-[#F0EBE5] dark:border-[#222224] flex items-center justify-between gap-3">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-neutral-900 hover:text-[#8D4164] dark:text-white dark:hover:text-pink-300 transition-colors group-hover:underline underline-offset-4"
          >
            <span>Explore case study</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
          </Link>

          {/* View Live button for live products */}
          {isLiveProduct && liveHref && (
            <a
              href={liveHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white bg-[#F3ECE9] hover:bg-[#EBDCE2] dark:bg-[#222224] dark:hover:bg-[#2C2C2E] border border-[#DFD3DA] dark:border-[#38383C] rounded-lg transition-all shadow-xs cursor-pointer shrink-0"
              title={`View ${project.title} live in new tab`}
            >
              <span>View live</span>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-600 dark:text-neutral-300" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
