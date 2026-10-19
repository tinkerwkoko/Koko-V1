import React, { useState } from 'react';
import { Mail, Linkedin, Github, FileText, ArrowUpRight } from 'lucide-react';
import { ResumeModal } from './ResumeModal';

export const Footer: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-[#E4D0D9] dark:border-[#171717] bg-[#F1E7E6] dark:bg-black text-[#85697A] dark:text-neutral-400 text-sm transition-colors duration-200">
        <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          {/* Connect links row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 sm:pb-10 border-b border-[#E4D0D9] dark:border-[#171717]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-heading dark:font-mono">
              <a
                href="mailto:kosiamamchukwu@gmail.com"
                className="text-[#6B5261] hover:text-[#4A3540] dark:text-neutral-300 dark:hover:text-white transition-colors inline-flex items-center gap-1.5 break-all"
              >
                <Mail className="w-4 h-4 text-[#85697A] dark:text-neutral-400 shrink-0" />
                <span>kosiamamchukwu@gmail.com</span>
              </a>

              <a
                href="https://www.linkedin.com/in/kosisoamamchukwu/"
                target="_blank"
                rel="noreferrer"
                className="text-[#6B5261] hover:text-[#4A3540] dark:text-neutral-300 dark:hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <Linkedin className="w-4 h-4 text-[#85697A] dark:text-neutral-400 shrink-0" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-[#85697A] dark:text-neutral-500" />
              </a>

              <a
                href="https://github.com/tinkerwkoko"
                target="_blank"
                rel="noreferrer"
                className="text-[#6B5261] hover:text-[#4A3540] dark:text-neutral-300 dark:hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <Github className="w-4 h-4 text-[#85697A] dark:text-neutral-400 shrink-0" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-[#85697A] dark:text-neutral-500" />
              </a>

              <button
                onClick={() => setResumeOpen(true)}
                className="text-[#4A3540] dark:text-white hover:text-[#6B4B5C] dark:hover:text-neutral-300 font-semibold transition-colors inline-flex items-center gap-1.5 underline underline-offset-4 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#85697A] dark:text-neutral-400 shrink-0" />
                <span>Resume</span>
              </button>
            </div>

            <div className="text-[#85697A] dark:text-neutral-500 font-heading dark:font-mono text-[10px] sm:text-[11px] tracking-wide">
              TECHNICAL PRODUCT MANAGEMENT · BUSINESS ANALYSIS · SYSTEMS THINKING · SOFTWARE ENGINEERING
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-body dark:font-sans text-[#85697A] dark:text-neutral-500">
            <div>© {currentYear} Kosi Amamchukwu. All rights reserved.</div>
            <div className="text-[11px] font-heading dark:font-sans text-[#85697A] dark:text-neutral-500">
              Designed with care & systems discipline.
            </div>
          </div>
        </div>
      </footer>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};
