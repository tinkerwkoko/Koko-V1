import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import acadhubBooksImg from '../assets/images/archive_acadhub_books_1795602823174.jpg';
import threadlineLedgerImg from '../assets/images/archive_threadline_ledger_1795602824338.jpg';
import skillsiftGlobeImg from '../assets/images/archive_skillsift_globe_1795602824399.jpg';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

type ContainerVariant =
  | 'catalogue'
  | 'dossier'
  | 'directory'
  | 'merchant'
  | 'publication'
  | 'audit'
  | 'notebook'
  | 'monograph';

function getVariant(slug: string): ContainerVariant {
  if (slug === 'acadhub') return 'catalogue';
  if (slug === 'threadline') return 'dossier';
  if (slug === 'skillsift') return 'directory';
  if (slug === 'pricex' || slug === 'aether') return 'merchant';
  if (slug === 'storytime-for-kids') return 'publication';
  if (
    slug === 'ealing-council' ||
    slug === 'leasehold-enfranchisement' ||
    slug === 'former-tenant-arrears' ||
    slug === 'food-delivery-orchestration' ||
    slug === 'mottars-faq-discoverability'
  ) {
    return 'audit';
  }
  if (slug === 'toodles' || slug === 'advice-generator') return 'notebook';
  return 'monograph';
}

function getArchiveClassification(variant: ContainerVariant, slug: string): string {
  switch (variant) {
    case 'catalogue':
      return 'Library Catalogue';
    case 'dossier':
      return 'Financial Investigation Dossier';
    case 'directory':
      return 'Talent Directory';
    case 'merchant':
      return slug === 'pricex' ? 'Merchant Trade Folio' : 'Commerce Build Record';
    case 'publication':
      return 'Publication Plate';
    case 'audit':
      return 'Process & Audit Ledger';
    case 'notebook':
      return 'Engineering Notebook';
    default:
      return 'Research & Strategy Monograph';
  }
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const variant = getVariant(project.slug);
  const recordNum = String((index ?? 0) + 1).padStart(2, '0');
  const classification = getArchiveClassification(variant, project.slug);

  const isLiveProduct =
    Boolean(project.liveUrl) ||
    project.status === 'Live product' ||
    project.status === 'Live demo';

  const liveHref =
    project.liveUrl ||
    (project.slug === 'storytime-for-kids' ? 'https://storytimeforkids.app' : undefined);

  const statusText = project.status.toUpperCase();

  // Select container surface stock per archival identity
  const surfaceClass =
    variant === 'dossier'
      ? 'paper-dossier'
      : variant === 'catalogue'
      ? 'paper-catalogue'
      : variant === 'directory'
      ? 'paper-directory'
      : variant === 'notebook'
      ? 'paper-notebook'
      : 'paper-catalogue';

  // Choose bespoke illustration or vintage plate thumbnail
  const engravingSrc =
    variant === 'catalogue'
      ? acadhubBooksImg
      : variant === 'dossier'
      ? threadlineLedgerImg
      : variant === 'directory'
      ? skillsiftGlobeImg
      : undefined;

  return (
    <article
      className={`group relative ${surfaceClass} flex flex-col justify-between h-full transition-transform duration-200 hover:-translate-y-0.5`}
    >
      {/* Variant-Specific Physical Document Detail */}
      {variant === 'dossier' && (
        <>
          {/* Folder Top Tab */}
          <div
            aria-hidden="true"
            className="absolute -top-3 left-4 h-3 px-3 bg-[#E3D0AC] border-t border-x border-[#4B3021]/30 flex items-center"
          >
            <span className="font-archive text-[9px] tracking-[0.12em] uppercase text-[#5C3D28]">
              File TL-{recordNum}
            </span>
          </div>
          {/* Restrained Wire Paperclip Silhouette */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 44"
            className="absolute -top-2.5 right-4 w-4 h-7 text-[#5A3F2B]/75 pointer-events-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M8 10v22a5 5 0 0 0 10 0V8a7 7 0 0 0-14 0v20" strokeLinecap="round" />
          </svg>
        </>
      )}

      {variant === 'catalogue' && (
        /* Classic library index card punch hole near left margin */
        <span
          aria-hidden="true"
          className="absolute top-3.5 left-3 w-2.5 h-2.5 rounded-full border border-[#4B3021]/30 bg-[#EFE2C8] shadow-inner"
        />
      )}

      {/* Top Classification Masthead */}
      <div
        className={`px-5 pt-4 pb-2.5 flex items-center justify-between gap-2 ${
          variant === 'directory'
            ? 'border-b-[3px] border-double border-[#4B3021]/35'
            : 'border-b border-[#4B3021]/20'
        } ${variant === 'catalogue' ? 'pl-8' : ''}`}
      >
        <span className="font-archive text-[10px] tracking-[0.12em] uppercase text-[#6E5037] truncate">
          {classification}
        </span>
        <span className="font-archive text-[10px] tracking-[0.1em] text-[#76573C] tabular-nums shrink-0">
          No. {recordNum}
        </span>
      </div>

      {/* Main Archival Body */}
      <div className="px-5 py-4 flex-1 flex flex-col justify-between space-y-4">
        {/* Title + Illustration / Vintage Plate Split */}
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="font-archive text-[10.5px] tracking-[0.06em] text-[#762F32] leading-snug">
                {project.category}
              </div>
              <h3 className="font-display text-xl sm:text-[22px] text-[#3A2316] leading-tight group-hover:text-[#762F32] transition-colors">
                <Link to={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
            </div>

            {/* Compact Engraved Bookplate / Vignette Illustration for flagship entries */}
            {engravingSrc && (
              <Link
                to={`/projects/${project.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className="w-20 h-16 sm:w-24 sm:h-20 shrink-0 overflow-hidden flex items-center justify-center"
              >
                <img
                  src={engravingSrc}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain engraving-print transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
            )}
          </div>

          {/* Vintage-Framed Product / Diagram Plate for Projects with Real Screenshots/Diagrams */}
          {!engravingSrc && project.coverImage && (
            <Link
              to={`/projects/${project.slug}`}
              className="block overflow-hidden border border-[#4B3021]/25 bg-[#E7D8BA] p-1"
            >
              <div className="h-32 sm:h-36 w-full overflow-hidden bg-[#EFE2C8]">
                <img
                  src={project.coverImage}
                  alt={`${project.title} archival plate`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top vintage-plate group-hover:scale-[1.02]"
                />
              </div>
            </Link>
          )}

          {/* Concise Editorial Summary */}
          <p className="font-editorial text-[14px] sm:text-[14.5px] text-[#4B3021]/92 leading-relaxed line-clamp-3">
            {project.summary}
          </p>
        </div>

        {/* Printed Ledger Metadata Strip */}
        <div className="space-y-2 pt-3 border-t border-[#4B3021]/18">
          <div className="flex items-baseline justify-between gap-3 text-xs">
            <span className="font-archive text-[10px] uppercase tracking-[0.09em] text-[#76573C] shrink-0">
              Role
            </span>
            <span className="font-editorial text-[13px] font-medium text-[#3A2316] text-right leading-snug">
              {project.role}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-archive text-[10px] uppercase tracking-[0.09em] text-[#76573C] shrink-0">
              Status
            </span>
            {project.slug === 'threadline' ? (
              <span className="archive-stamp text-[10px] -rotate-1">
                {statusText}
              </span>
            ) : project.slug === 'acadhub' ? (
              <span className="archive-stamp text-[10px]">
                {statusText}
              </span>
            ) : (
              <span className="font-archive text-[10.5px] uppercase tracking-[0.08em] text-[#626044]">
                {statusText}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Action Bar */}
      <div className="px-5 py-3 border-t border-[#4B3021]/18 bg-[#4B3021]/[0.025] flex items-center justify-between gap-3">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-editorial text-[13.5px] font-semibold text-[#3A2316] group-hover:text-[#762F32] archive-link"
        >
          <span>{variant === 'dossier' ? 'Open dossier' : 'Examine case study'}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>

        {isLiveProduct && liveHref && (
          <a
            href={liveHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-archive text-[11px] tracking-[0.06em] text-[#6E5037] hover:text-[#762F32] transition-colors shrink-0"
            title={`Visit ${project.title} live`}
          >
            <span>View live</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        )}
      </div>
    </article>
  );
};
