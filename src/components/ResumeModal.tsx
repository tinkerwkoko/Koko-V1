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
              Kosiso Racheal Amamchukwu — Curriculum Vitae
            </h2>
            <p className="text-[11px] sm:text-xs text-neutral-400">Technical Product Manager & Business Analyst</p>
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
            <h1 className="text-2xl font-bold tracking-tight text-white">Kosiso Racheal Amamchukwu</h1>
            <p className="text-neutral-400 font-mono text-xs mt-1">
              TECHNICAL PRODUCT MANAGEMENT · BUSINESS ANALYSIS · SYSTEMS THINKING · SOFTWARE ENGINEERING
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 mt-3">
              <span>kosiamamchukwu@gmail.com</span>
              <span aria-hidden="true">·</span>
              <span>https://kosiso.site</span>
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
              Technical Product Manager and Business Analyst with hands-on experience in product definition, technical specifications, workflow design, engineering coordination, and quality assurance. Computer Science background with strong problem-solving skills spanning Python, SQL, systems modeling, and process engineering.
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
                <span className="font-semibold text-white">Lagos State University (LASU)</span>
                <span className="text-xs font-mono text-neutral-400">Expected August 2028</span>
              </div>
              <div className="text-xs text-neutral-300 mt-0.5">BSc Computer Science · Part-time Programme · 400-Level</div>
              <div className="text-xs text-neutral-400 mt-1 font-mono">
                Academic Standing: First Class Honours Track · Current CGPA: 4.64 / 5.00
              </div>
              <p className="text-xs text-neutral-400 mt-2">
                Core coursework: Data Structures, Algorithm Analysis, Operating Systems, Relational Database Architecture, and Discrete Mathematics.
              </p>
            </div>
          </div>

          {/* Employment History */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Briefcase className="w-4 h-4 text-white" />
              <h3 className="text-xs uppercase tracking-wider font-mono text-neutral-400">
                Employment History
              </h3>
            </div>
            <div className="space-y-4">
              {/* Emerj LLC */}
              <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-semibold text-white">Emerj LLC</span>
                  <span className="text-xs font-mono text-neutral-400">2025 – Present · Remote</span>
                </div>
                <div className="text-xs text-neutral-300">Technical Product Manager</div>
                <ul className="list-disc list-inside text-xs text-neutral-400 space-y-1">
                  <li>Coordinated cross-functional teams across product, design, mobile, frontend, backend, QA, DevOps, and operations using Jira and ClickUp.</li>
                  <li>StoryTime for Kids: Owned delivery across a 60+ contributor organisation; authored PRDs, API contracts, cross-platform regression QA, and App Store / Google Play submissions.</li>
                  <li>Legal WatchDog: Defined enterprise regulatory monitoring specifications, multi-jurisdiction tracking, change detection, and RBAC workflows.</li>
                  <li>EnergyIQ: Led discovery with 11 commercial solar users; identified inverter compatibility gaps and proposed adopted hybrid hardware-software architecture.</li>
                  <li>Synaptra: Authored initial concept PRD and investor pitch deck for proposed VR cognitive training platform with clinician dashboard and safety protocols.</li>
                </ul>
              </div>

              {/* Table4Thirteen */}
              <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-semibold text-white">Table4Thirteen</span>
                  <span className="text-xs font-mono text-neutral-400">Dec 2024 – May 2025 · Contract</span>
                </div>
                <div className="text-xs text-neutral-300">Product Manager & Project Manager · Nigeria, London, Manchester</div>
                <ul className="list-disc list-inside text-xs text-neutral-400 space-y-1">
                  <li>Owned product and operational execution from concept through launch for invitation-only 13-seat luxury dining and networking club.</li>
                  <li>Managed web developers, creative contributors, multi-city vendor networks, and operational SOP playbooks across Jira and ClickUp.</li>
                  <li>Delivered 12 events, generated 180+ qualified leads, contributed to a 28% booking rate, and supported £5,000 seed raise.</li>
                </ul>
              </div>

              {/* Ahonsi & Co. Consulting */}
              <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-semibold text-white">Ahonsi & Co. Consulting</span>
                  <span className="text-xs font-mono text-neutral-400">June 2024 – June 2025 · Remote Contract</span>
                </div>
                <div className="text-xs text-neutral-300">Business Analyst / Business Process Analyst · UK Client Engagements</div>
                <ul className="list-disc list-inside text-xs text-neutral-400 space-y-1">
                  <li>Investigated 1,900 municipal garage assets, evidenced a 37% misclassification rate, and restored visibility after 4–5 years without accurate records.</li>
                  <li>Mapped As-Is/To-Be BPMN workflows; authored audit-ready BRDs, SOPs, and cross-departmental RACI matrices using Jira and ClickUp.</li>
                  <li>Mapped statutory leasehold enfranchisement across 12 deadlines, 4 dispute pathways, and 7+ stakeholder groups.</li>
                  <li>Used SQL, Python, and advanced Excel for data extraction, record reconciliation, and database preparation.</li>
                </ul>
              </div>

              {/* Davetech Solutions */}
              <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-semibold text-white">Davetech Solutions</span>
                  <span className="text-xs font-mono text-neutral-400">Sept 2022 – Nov 2024 · Remote Contract</span>
                </div>
                <div className="text-xs text-neutral-300">Junior Product Manager · Client Software Engagements</div>
                <ul className="list-disc list-inside text-xs text-neutral-400 space-y-1">
                  <li>Owned product definition and requirements through MVP delivery across four client products (e-commerce, talent marketplace, fitness booking, site auditing).</li>
                  <li>Authored PRDs, FRDs, wireframes, user journeys, user stories, and acceptance criteria in Jira, ClickUp, Trello, and Google Workspace.</li>
                  <li>Coordinated developers and designers, conducted Figma design reviews, and executed functional staging QA.</li>
                </ul>
              </div>

              {/* Bess Gas */}
              <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-semibold text-white">Bess Gas</span>
                  <span className="text-xs font-mono text-neutral-400">July 2021 – Aug 2022 · On-site</span>
                </div>
                <div className="text-xs text-neutral-300">Operations / Business Analyst · Anambra, Nigeria</div>
                <ul className="list-disc list-inside text-xs text-neutral-400 space-y-1">
                  <li>Managed operational records, warehouse-to-shop stock reconciliation, and daily sales receipts for LPG equipment (200–500 units handled on high-volume days).</li>
                  <li>Audited incoming supplier waybills and received goods; tracked operations in Excel, QuickBooks, SAP, and Odoo.</li>
                  <li>Investigated inventory discrepancies and introduced stricter controls, SOPs, and workflow documentation.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Independent Technical Product Engagements */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Code className="w-4 h-4 text-white" />
              <h3 className="text-xs uppercase tracking-wider font-mono text-neutral-400">
                Independent Technical Product Engagements
              </h3>
            </div>
            <div className="space-y-3">
              <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded text-xs space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-semibold text-white">SkillSift (https://skillsift.online)</span>
                  <span className="text-[11px] font-mono text-neutral-400">2024 – 2026 · Technical Product Manager</span>
                </div>
                <p className="text-neutral-300 leading-relaxed">
                  Authored PRD v1.1, FRD, TRD, and maintained Entity-Relationship Schemas for an AI talent evaluation platform (formerly CredLane / SkillBridge). Specified PostgreSQL, TypeORM, Argon2 hashing, JWT refresh rotation, and 3-stage proctored testing. Coordinated 7 frontend devs via ClickUp and resolved assessment scoring engine miscalibrations ahead of launch.
                </p>
              </div>

              <div className="bg-[#121212] border border-[#1C1C1C] p-4 rounded text-xs space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-semibold text-white">PriceX</span>
                  <span className="text-[11px] font-mono text-neutral-400">June – Sept 2026 · Sole Technical Product Manager</span>
                </div>
                <p className="text-neutral-300 leading-relaxed">
                  End-to-end product definition for offline Nigerian merchants. Personally built an interactive working prototype using AI models to demonstrate application state and merchant workflows. Authored full PRD, FRD, TRD, REST API schemas, and Nigerian data protection compliance models.
                </p>
              </div>
            </div>
          </div>

          {/* Certifications & Training */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-4 h-4 text-white" />
              <h3 className="text-xs uppercase tracking-wider font-mono text-neutral-400">
                Certifications & Specialised Training
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                <div className="font-medium text-white">Microsoft AI Product Manager</div>
                <div className="text-neutral-400 text-[11px] mt-0.5">Microsoft Verified Credential (2024)</div>
              </div>
              <div className="p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                <div className="font-medium text-white">IBM Product Manager & Business Analysis</div>
                <div className="text-neutral-400 text-[11px] mt-0.5">IBM Professional Certification (2024)</div>
              </div>
              <div className="p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                <div className="font-medium text-white">Frontend Engineering Diploma</div>
                <div className="text-neutral-400 text-[11px] mt-0.5">AltSchool Africa, School of Engineering (2022–2023)</div>
              </div>
              <div className="p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                <div className="font-medium text-white">Asana Workflow Specialist</div>
                <div className="text-neutral-400 text-[11px] mt-0.5">Asana Enterprise Certification (2024)</div>
              </div>
              <div className="p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                <div className="font-medium text-white">Data Analytics & Workflow Training</div>
                <div className="text-neutral-400 text-[11px] mt-0.5">DataraFlow (2026, Completed) · Research Focus</div>
              </div>
              <div className="p-3 bg-[#121212] border border-[#1C1C1C] rounded">
                <div className="font-medium text-white">Quantitative Methods & Foundations</div>
                <div className="text-neutral-400 text-[11px] mt-0.5">WorldQuant University (2026, Completed)</div>
              </div>
            </div>
          </div>

          {/* Capabilities Inventory */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Code className="w-4 h-4 text-white" />
              <h3 className="text-xs uppercase tracking-wider font-mono text-neutral-400">
                Core Capabilities & Tooling
              </h3>
            </div>
            <div className="space-y-2 text-xs text-neutral-300">
              <p>
                <span className="text-white font-medium">Product & Technical Specs:</span> PRD/FRD/TRD authoring, user journeys, screen-level specs, Gherkin acceptance criteria, ER schema modelling, API contract validation, interactive prototyping with AI models, staging QA & regression matrices.
              </p>
              <p>
                <span className="text-white font-medium">Business Analysis & Operations:</span> Stakeholder discovery, As-Is/To-Be BPMN process mapping, business rules & escalation logic, BRD/SOP authoring, RACI governance matrices, inventory controls, sales reconciliation, data extraction and cleaning.
              </p>
              <p>
                <span className="text-white font-medium">Technical Stack & Tools:</span> Python, SQL, TypeScript, JavaScript, React, Next.js, Node.js, Supabase, React Native, Tailwind CSS, PostgreSQL, TypeORM, Postman, Swagger, Jira, ClickUp, Trello, Figma, Amplitude, Power BI, Excel, QuickBooks, SAP, Odoo.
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
