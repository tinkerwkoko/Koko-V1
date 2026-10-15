import React from 'react';
import { X, Download, Printer, ExternalLink, GraduationCap, Award, Briefcase, Code } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0A0A0A] border border-[#222222] rounded-lg shadow-2xl flex flex-col overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#1C1C1C] bg-black">
          <div className="pr-2">
            <h2 id="resume-title" className="text-sm sm:text-base font-semibold text-white">
              Kosi Amamchukwu — CV
            </h2>
            <p className="text-[11px] sm:text-xs text-neutral-400">Systems, Product Management & Engineering</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-white bg-[#141414] border border-[#2B2B2B] rounded hover:border-neutral-400 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save PDF</span>
              <span className="sm:hidden">Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white rounded transition-colors cursor-pointer"
              aria-label="Close resume dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Document Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8 text-sm leading-relaxed bg-[#0A0A0A]">
          {/* Header Info */}
          <div className="border-b border-[#1C1C1C] pb-6">
            <h1 className="text-2xl font-bold tracking-tight text-white">Kosi Amamchukwu</h1>
            <p className="text-neutral-400 font-mono text-xs mt-1">
              SYSTEMS THINKING · PRODUCT MANAGEMENT · BUSINESS ANALYSIS · SOFTWARE ENGINEERING
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 mt-3">
              <span>kosiamamchukwu@gmail.com</span>
              <span aria-hidden="true">·</span>
              <a
                href="https://www.linkedin.com/in/kosisoamamchukwu/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-1"
              >
                LinkedIn <ExternalLink className="w-3 h-3" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://github.com/tinkerwkoko"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-1"
              >
                GitHub <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="mt-4 text-neutral-300 text-sm">
              I work across business, users, and technology to turn complex problems into systems and solutions that work. Spanning product strategy, business process analysis, and software development.
            </p>
          </div>

          {/* Education & Standing */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap className="w-4 h-4 text-white" />
              <h3 className="text-xs uppercase tracking-wider font-mono text-neutral-400">Education</h3>
            </div>
            <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                <span className="font-semibold text-white">Lagos State University</span>
                <span className="text-xs font-mono text-neutral-400">2024 – 2028 (Expected)</span>
              </div>
              <div className="text-xs text-neutral-300 mt-0.5">BSc Computer Science · Part-time Programme</div>
              <div className="text-xs text-neutral-400 mt-1 font-mono">
                Academic Standing: First Class Track · CGPA: 4.64 / 5.00
              </div>
              <p className="text-xs text-neutral-400 mt-2">
                Coursework: Data Structures, Algorithm Design, Relational Database Systems, Operating Systems, Systems Architecture. Active undergraduate research in medical image segmentation robustness.
              </p>
            </div>
          </div>

          {/* Experience & Key Projects */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Briefcase className="w-4 h-4 text-white" />
              <h3 className="text-xs uppercase tracking-wider font-mono text-neutral-400">
                Selected Work & Experience
              </h3>
            </div>
            <div className="space-y-4">
              <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-semibold text-white">StoryTime for Kids</span>
                  <span className="text-xs font-mono text-neutral-400">2024 – Present</span>
                </div>
                <div className="text-xs text-neutral-300 mt-0.5">Lead Product Manager · Mobile App Release</div>
                <ul className="list-disc list-inside text-xs text-neutral-400 mt-2 space-y-1">
                  <li>Authored end-to-end PRD for children’s literacy product with audio sync and offline reading.</li>
                  <li>Coordinated cross-functional design and mobile engineering squads through App Store and Google Play launches.</li>
                  <li>Conducted regression validation and established post-launch feedback loops for iterative releases.</li>
                </ul>
              </div>

              <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-semibold text-white">CredLane / SkillBridge</span>
                  <span className="text-xs font-mono text-neutral-400">2024 – 2025</span>
                </div>
                <div className="text-xs text-neutral-300 mt-0.5">Product Manager · Two-Sided Platform</div>
                <ul className="list-disc list-inside text-xs text-neutral-400 mt-2 space-y-1">
                  <li>Defined onboarding, assessment flows, and rubric scoring connecting assessed talent with employers.</li>
                  <li>Decomposed specifications into 114 engineering tickets across 11 epics with strict acceptance criteria.</li>
                  <li>Led weekly technical reviews and API contract alignment between frontend and backend squads.</li>
                </ul>
              </div>

              <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-semibold text-white">Ealing Council</span>
                  <span className="text-xs font-mono text-neutral-400">2024</span>
                </div>
                <div className="text-xs text-neutral-300 mt-0.5">Lead Business Analyst · Process Redesign</div>
                <ul className="list-disc list-inside text-xs text-neutral-400 mt-2 space-y-1">
                  <li>Investigated 1,900 municipal garage assets where 37% carried inaccurate status classifications.</li>
                  <li>Mapped As-Is and To-Be BPMN workflows; authored comprehensive BRD and standard operating procedures.</li>
                  <li>Established cross-departmental RACI governance across Housing, Finance, and Asset Maintenance.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Certifications & Training */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-4 h-4 text-white" />
              <h3 className="text-xs uppercase tracking-wider font-mono text-neutral-400">
                Certifications & Training
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                <div className="font-medium text-xs text-white">Microsoft AI Product Manager</div>
                <div className="text-[11px] text-neutral-400 mt-0.5">Microsoft Verified Credential (2024)</div>
              </div>
              <div className="p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                <div className="font-medium text-xs text-white">IBM Product Manager & Business Analysis</div>
                <div className="text-[11px] text-neutral-400 mt-0.5">IBM Professional Certification (2024)</div>
              </div>
              <div className="p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                <div className="font-medium text-xs text-white">Asana Workflow Specialist</div>
                <div className="text-[11px] text-neutral-400 mt-0.5">Asana Enterprise Certification (2024)</div>
              </div>
              <div className="p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                <div className="font-medium text-xs text-white">Frontend Engineering Diploma</div>
                <div className="text-[11px] text-neutral-400 mt-0.5">AltSchool Africa, School of Engineering (2022–2023)</div>
              </div>
            </div>
          </div>

          {/* Core Capabilities */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Code className="w-4 h-4 text-white" />
              <h3 className="text-xs uppercase tracking-wider font-mono text-neutral-400">
                Capabilities & Tooling
              </h3>
            </div>
            <div className="space-y-2 text-xs text-neutral-300">
              <p>
                <span className="text-white font-medium">Product Management & Systems:</span> PRD/FRD/TRD authoring, user journeys, MVP scoping, feature prioritization, roadmapping, backlog management, BPMN process mapping, BRD & SOP documentation, RACI matrices.
              </p>
              <p>
                <span className="text-white font-medium">Languages & Frontend:</span> TypeScript, JavaScript (ES6+), Python, SQL, Java, HTML5, CSS3, React, Next.js, Node.js, Tailwind CSS, REST APIs.
              </p>
              <p>
                <span className="text-white font-medium">Tools:</span> Jira, Asana, ClickUp, Notion, Confluence, Figma, Miro, Postman, Git/GitHub, Power BI.
              </p>
            </div>
          </div>
        </div>

        {/* Footer with actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-4 sm:px-6 py-3 border-t border-[#1C1C1C] bg-black text-xs">
          <span className="text-neutral-500 text-[11px] sm:text-xs">Curriculum Vitae verified for accuracy · October 2026</span>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 py-1 font-medium text-white hover:text-neutral-300 transition-colors cursor-pointer self-end sm:self-auto"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download / Print Copy</span>
          </button>
        </div>
      </div>
    </div>
  );
};
