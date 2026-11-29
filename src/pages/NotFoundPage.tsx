import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  BotanicalSprig,
  CornerFlourishes,
  OrnamentalDivider,
  ScallopedLabelButton
} from '../components/VintageOrnaments';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 text-[#4B3021]">
      <div className="max-w-[920px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="relative paper-catalogue paper-layered p-8 sm:p-12 text-center space-y-6">
          <CornerFlourishes className="text-[#4B3021]/35" />

          <div className="inline-flex items-center justify-center gap-2 font-archive text-[11px] tracking-[0.16em] uppercase text-[#762F32]">
            <BotanicalSprig className="w-4 h-4" />
            <span>Error 404 · Folio Not Found</span>
            <BotanicalSprig className="w-4 h-4 -scale-x-100" />
          </div>

          <h1 className="font-display text-3xl sm:text-5xl text-[#362015] leading-[1.12] text-balance">
            This page is not in the archive.
          </h1>

          <p className="max-w-xl mx-auto font-editorial text-[15px] sm:text-base text-[#4B3021] leading-relaxed">
            The folio or case study you requested could not be located. It may have been moved,
            renamed, or the address may contain a typographical error.
          </p>

          <div className="pt-2">
            <OrnamentalDivider variant="dotted" />
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <ScallopedLabelButton to="/">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Home</span>
            </ScallopedLabelButton>

            <Link to="/projects" className="btn-outline-ink">
              <span>Inspect Projects Catalogue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <nav
            aria-label="Recovery navigation"
            className="pt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-archive text-[11px] tracking-[0.08em] text-[#6C4D35]"
          >
            <Link to="/experience" className="hover:text-[#762F32] transition-colors">
              Experience
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/approach-skills" className="hover:text-[#762F32] transition-colors">
              Approach &amp; Skills
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/contact" className="hover:text-[#762F32] transition-colors">
              Correspondence
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
};
