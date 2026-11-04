import React, { useState } from 'react';
import { Mail, Linkedin, Github, FileText, ArrowUpRight } from 'lucide-react';
import { ResumeModal } from './ResumeModal';
import { RESUME_URL, LINKEDIN_URL, GITHUB_URL, EMAIL_ADDRESS } from '../data/links';

export const Footer: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-[#E5E0DB] dark:border-[#1F1F1F] bg-[#FAF9F6] dark:bg-[#0C0C0C] text-neutral-600 dark:text-neutral-400 text-sm transition-colors duration-200">
        <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          {/* Connect links row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 sm:pb-10 border-b border-[#E5E0DB] dark:border-[#171717]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-mono">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors inline-flex items-center gap-1.5 break-all"
              >
                <Mail className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                <span>{EMAIL_ADDRESS}</span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <Linkedin className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-500 dark:text-neutral-400" />
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <Github className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-500 dark:text-neutral-400" />
              </a>

              <div className="inline-flex items-center gap-2">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-900 dark:text-white hover:text-[#8D4164] dark:hover:text-pink-300 font-semibold transition-colors inline-flex items-center gap-1.5 underline underline-offset-4 cursor-pointer"
                  title="View / Download official CV on Google Drive"
                >
                  <FileText className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                  <span>CV / Resume</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-500 dark:text-neutral-400" />
                </a>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="text-[11px] text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors cursor-pointer"
                  title="Preview interactive CV in-browser"
                >
                  (preview)
                </button>
              </div>
            </div>

            <div className="text-[#85697A] dark:text-neutral-500 font-heading dark:font-mono text-[10px] sm:text-[11px] tracking-wide">
              TECHNICAL PRODUCT MANAGEMENT · BUSINESS ANALYSIS · SYSTEMS THINKING · SOFTWARE ENGINEERING
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-body dark:font-sans text-[#85697A] dark:text-neutral-500">
            <div>© {currentYear} Kosi Amamchukwu. All rights reserved.</div>
            <div className="text-[11px] font-heading dark:font-mono text-[#85697A] dark:text-neutral-500">
              Lagos, Nigeria · Available Globally
            </div>
          </div>
        </div>
      </footer>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};
