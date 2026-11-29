import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { CornerFlourishes, PhotoCornerMounts } from './VintageOrnaments';
import acadhubBooksImg from '../assets/images/archive_acadhub_books_1795602823174.jpg';
import acadhubBooksWebp from '../assets/images/archive_acadhub_books.webp';
import threadlineLedgerImg from '../assets/images/archive_threadline_ledger_1795602824338.jpg';
import threadlineLedgerWebp from '../assets/images/archive_threadline_ledger.webp';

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

  // Select tactile archival stock per subject matter for organic variation
  const surfaceClass =
    variant === 'dossier'
      ? 'paper-dossier'
      : variant === 'directory' || variant === 'publication'
      ? 'paper-directory paper-layered'
      : variant === 'notebook'
      ? 'paper-notebook'
      : variant === 'audit'
      ? 'paper-catalogue'
      : 'paper-catalogue paper-layered';

  const engravingSrc =
    variant === 'catalogue'
      ? acadhubBooksImg
      : variant === 'dossier'
      ? threadlineLedgerImg
      : undefined;

  const engravingWebpSrc =
    variant === 'catalogue'
      ? acadhubBooksWebp
      : variant === 'dossier'
      ? threadlineLedgerWebp
      : undefined;

  const showBookplateCorners =
    variant === 'directory' || variant === 'publication' || variant === 'monograph';

  return (
    <article
      className={`group relative ${surfaceClass} flex flex-col justify-between h-full transition-transform duration-300 hover:-translate-y-1`}
    >
      {/* Bookplate corner ornaments on select archival sheets */}
      {showBookplateCorners && <CornerFlourishes className="text-[#4B3021]/30" />}

      {/* Investigation Dossier folder tab & wire paperclip */}
      {variant === 'dossier' && (
        <>
          <div
            aria-hidden="true"
            className="absolute -top-3.5 left-4 h-3.5 px-3.5 bg-[#E0CBA3] border-t border-x border-[#4B3021]/35 rounded-t-md flex items-center shadow-2xs"
          >
            <span className="font-archive text-[9px] tracking-[0.11em] uppercase text-[#4B3021]">
              File TL-{recordNum}
            </span>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 44"
            className="absolute -top-3 right-5 w-4 h-7 text-[#4B3021]/75 pointer-events-none drop-shadow-[0_1px_1px_rgba(54,32,21,0.2)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M8 10v22a5 5 0 0 0 10 0V8a7 7 0 0 0-14 0v20" strokeLinecap="round" />
          </svg>
        </>
      )}

      {/* Library Index Card brass-rimmed punch hole */}
      {variant === 'catalogue' && (
        <span
          aria-hidden="true"
          className="absolute top-3.5 left-3.5 w-3 h-3 rounded-full border border-[#4B3021]/40 bg-[#E6D4B2] shadow-[inset_0_1px_2px_rgba(54,32,21,0.3)] ring-1 ring-[#F6ECD8]/80"
        />
      )}

      {/* Top Classification Masthead */}
      <div
        className={`px-5 pt-4 pb-2.5 flex items-center justify-between gap-2 ${
          variant === 'directory' || variant === 'publication'
            ? 'border-b-[3px] border-double border-[#4B3021]/32'
            : variant === 'audit'
            ? 'border-b border-dotted border-[#4B3021]/38'
            : 'border-b border-[#4B3021]/22'
        } ${variant === 'catalogue' ? 'pl-9' : ''}`}
      >
        <span className="font-archive text-[10px] tracking-[0.1em] uppercase text-[#6C4D35] truncate inline-flex items-center gap-1.5">
          <span className="text-[#762F32]/75" aria-hidden="true">
            {variant === 'dossier' ? '§' : variant === 'directory' ? '✦' : '❦'}
          </span>
          <span className="truncate">{classification}</span>
        </span>
        <span className="font-archive text-[10px] tracking-[0.08em] text-[#76573C] tabular-nums shrink-0">
          No. {recordNum}
        </span>
      </div>

      {/* Main Archival Body */}
      <div className="px-5 py-4 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0 flex-1">
              <div className="font-editorial italic text-[12.5px] text-[#762F32] leading-snug">
                {project.category}
              </div>
              <h3 className="font-display text-xl sm:text-[22px] text-[#362015] leading-tight group-hover:text-[#762F32] transition-colors">
                <Link to={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
            </div>

            {/* Engraved Bookplate Vignette for Flagship Entries */}
            {engravingSrc && (
              <Link
                to={`/projects/${project.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className="w-20 h-16 sm:w-24 sm:h-20 shrink-0 overflow-hidden flex items-center justify-center"
              >
                <picture className="w-full h-full flex items-center justify-center">
                  {engravingWebpSrc && <source srcSet={engravingWebpSrc} type="image/webp" />}
                  <img
                    src={engravingSrc}
                    alt=""
                    width={600}
                    height={448}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain engraving-print transition-transform duration-300 group-hover:scale-105"
                  />
                </picture>
              </Link>
            )}
          </div>

          {/* Framed Archival Plate with Photo-Corner Mounts for Screenshot/Diagram Projects */}
          {!engravingSrc && project.coverImage && (
            <Link
              to={`/projects/${project.slug}`}
              className="relative block p-1.5 bg-[#F6ECD8]/90 border border-[#4B3021]/28 rounded-[6px] shadow-[0_2px_8px_rgba(54,32,21,0.08)]"
            >
              <PhotoCornerMounts />
              <div className="h-32 sm:h-36 w-full overflow-hidden rounded-[3px] bg-[#E8D8B8] border border-[#4B3021]/18">
                <img
                  src={project.coverImage}
                  alt={`${project.title} archival plate`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top vintage-plate group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          )}

          {/* Concise Editorial Summary */}
          <p className="font-editorial text-[14px] sm:text-[14.5px] text-[#4B3021] leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Printed Ledger Metadata Strip */}
        <div className="space-y-2 pt-3 border-t border-dotted border-[#4B3021]/30">
          <div className="flex items-baseline justify-between gap-3 text-xs">
            <span className="font-archive text-[10px] uppercase tracking-[0.08em] text-[#76573C] shrink-0">
              Role
            </span>
            <span className="font-editorial text-[13px] font-medium text-[#362015] text-right leading-snug">
              {project.role}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-archive text-[10px] uppercase tracking-[0.08em] text-[#76573C] shrink-0">
              Status
            </span>
            {project.slug === 'threadline' ? (
              <span className="archive-stamp text-[9.5px] -rotate-1">
                {statusText}
              </span>
            ) : project.slug === 'acadhub' ? (
              <span className="archive-stamp text-[9.5px]">
                {statusText}
              </span>
            ) : (
              <span className="archive-stamp-olive text-[9.5px]">
                {statusText}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Stationery Footer Action Bar */}
      <div className="px-5 py-3 border-t border-[#4B3021]/18 bg-[#4B3021]/[0.03] rounded-b-[inherit] flex items-center justify-between gap-3">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-editorial text-[13.5px] font-semibold text-[#362015] group-hover:text-[#762F32] archive-link"
        >
          <span>{variant === 'dossier' ? 'Open Dossier' : 'Examine Case Study'}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>

        {isLiveProduct && liveHref && (
          <a
            href={liveHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#4B3021]/30 bg-[#F6ECD8]/65 font-archive text-[10.5px] tracking-[0.04em] text-[#4B3021] hover:border-[#762F32] hover:text-[#762F32] transition-colors shrink-0"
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
