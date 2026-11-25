import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { RESUME_URL, LINKEDIN_URL, GITHUB_URL, EMAIL_ADDRESS } from '../data/links';
import footerFloralImg from '../assets/images/footer_vintage_floral_1795602821945.jpg';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full overflow-hidden bg-[#23150E] text-[#F4EAD6] border-t-2 border-[#4B3021]/60">
      {/* Full-Width Vintage Archival Botanical Photograph */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={footerFloralImg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-[1.09] opacity-85 select-none pointer-events-none"
        />
        {/* Measured warm espresso scrim for effortless ivory text legibility while preserving floral richness */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#190E09]/92 via-[#23150E]/68 to-[#1E110A]/74" />
      </div>

      {/* Footer Content Overlay */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-20 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end pb-10 sm:pb-12">
          {/* Left: Colophon Quote & Handwritten Signature */}
          <div className="md:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 font-archive text-[11px] uppercase tracking-[0.14em] text-[#D9C5A4]">
              <span aria-hidden="true">❦</span>
              <span>Colophon · Kosiso’s Archive</span>
            </div>
            <p className="font-editorial italic text-xl sm:text-2xl text-[#F7EFE0] leading-snug max-w-md text-balance">
              “Turning complex problems into systems and solutions that endure.”
            </p>
            <div className="font-hand text-3xl text-[#E7D5B6] pt-1 select-none">
              Kosiso Amamchukwu
            </div>
          </div>

          {/* Right: Verified Contact & Archive Index Links */}
          <div className="md:col-span-6 md:text-right space-y-4">
            <div className="flex flex-wrap md:justify-end items-center gap-x-6 gap-y-2.5 text-sm font-editorial">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="text-[#F4EAD6] hover:text-white underline underline-offset-4 decoration-[#D9C5A4]/50 hover:decoration-[#F4EAD6] transition-colors break-all"
              >
                {EMAIL_ADDRESS}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#F4EAD6] hover:text-white underline underline-offset-4 decoration-[#D9C5A4]/50 hover:decoration-[#F4EAD6] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#F4EAD6] hover:text-white underline underline-offset-4 decoration-[#D9C5A4]/50 hover:decoration-[#F4EAD6] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#F4EAD6]/35 bg-[#F4EAD6]/10 text-[#F4EAD6] hover:bg-[#F4EAD6]/20 hover:border-[#F4EAD6]/65 font-medium transition-colors"
                title="View or download official CV on Google Drive"
              >
                <span>CV / Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-85" />
              </a>
            </div>

            <div className="flex flex-wrap md:justify-end items-center gap-x-4 gap-y-1.5 font-archive text-[11px] tracking-[0.07em] text-[#D9C5A4]/90">
              <Link to="/about" className="hover:text-[#F4EAD6] transition-colors">
                About
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/projects" className="hover:text-[#F4EAD6] transition-colors">
                Projects
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/skills-tools" className="hover:text-[#F4EAD6] transition-colors">
                Skills &amp; Tools
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/education-recognition" className="hover:text-[#F4EAD6] transition-colors">
                Education &amp; Recognition
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/contact" className="hover:text-[#F4EAD6] transition-colors">
                Correspondence
              </Link>
            </div>
          </div>
        </div>

        {/* Ornamental Ivory Colophon Rule */}
        <div aria-hidden="true" className="flex items-center gap-3 pb-5">
          <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#F4EAD6]/30 to-[#F4EAD6]/35" />
          <svg
            viewBox="0 0 36 12"
            className="w-9 h-3 text-[#DFCCA8]/75 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M18 1.5C16.4 4.2 14.5 5.4 11 6c3.5.6 5.4 1.8 7 4.5 1.6-2.7 3.5-3.9 7-4.5-3.5-.6-5.4-1.8-7-4.5Z" />
            <circle cx="18" cy="6" r="1.2" fill="currentColor" stroke="none" />
          </svg>
          <span className="flex-1 h-px bg-gradient-to-l from-transparent via-[#F4EAD6]/30 to-[#F4EAD6]/35" />
        </div>

        {/* Printed Colophon Footer Line */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-archive text-[11px] tracking-[0.07em] text-[#DFCCA8]/90">
          <div>© {currentYear} Kosiso’s Archive · Set in Young Serif, Lora &amp; Special Elite</div>
          <div>Lagos, Nigeria · Available Globally</div>
        </div>
      </div>
    </footer>
  );
};
