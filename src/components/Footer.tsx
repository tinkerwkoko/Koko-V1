import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, Github, FileText, ArrowUpRight } from 'lucide-react';
import { ResumeModal } from './ResumeModal';

export const Footer: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-[#171717] bg-black text-neutral-400 text-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-[#171717]">
            {/* Identity */}
            <div className="space-y-1.5">
              <Link
                to="/"
                className="text-base font-semibold text-white hover:text-neutral-300 transition-colors inline-block"
              >
                Kosi Amamchukwu
              </Link>
              <p className="text-xs text-neutral-400 max-w-md leading-relaxed">
                Systems thinking, product management, and engineering. Turning complex problems into structured systems and executable solutions.
              </p>
            </div>

            {/* Direct Connect in actual footer (no footer nav) */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-mono">
              <a
                href="mailto:kosiamamchukwu@gmail.com"
                className="text-neutral-300 hover:text-white transition-colors inline-flex items-center gap-1.5 break-all"
              >
                <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>kosiamamchukwu@gmail.com</span>
              </a>

              <a
                href="https://www.linkedin.com/in/kosisoamamchukwu/"
                target="_blank"
                rel="noreferrer"
                className="text-neutral-300 hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <Linkedin className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-500" />
              </a>

              <a
                href="https://github.com/KosiAmam"
                target="_blank"
                rel="noreferrer"
                className="text-neutral-300 hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <Github className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-500" />
              </a>

              <button
                onClick={() => setResumeOpen(true)}
                className="text-white hover:text-neutral-300 transition-colors inline-flex items-center gap-1.5 underline underline-offset-4 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>Resume</span>
              </button>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-500">
            <div>© {currentYear} Kosi Amamchukwu. All rights reserved.</div>
            <div className="text-neutral-500 font-mono text-[10px] sm:text-[11px]">
              SYSTEMS THINKING · PRODUCT MANAGEMENT · ENGINEERING
            </div>
          </div>
        </div>
      </footer>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};
