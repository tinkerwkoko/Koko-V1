import React, { useState } from 'react';
import {
  Layers,
  Database,
  Sparkles,
  CreditCard,
  MonitorSmartphone,
  ArrowRight,
  GitBranch,
  ShieldCheck,
  BookOpen
} from 'lucide-react';
import { acadHubArchitectureLayers, AcadHubArchitectureLayer } from '../data/acadhub';

/**
 * Hero Architectural System Overview visual — styled as an academic monograph blueprint plate.
 */
export const AcadHubHeroSchematic: React.FC = () => {
  return (
    <div className="paper-catalogue p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#4B3021]/22">
        <div>
          <span className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
            Plate I · Product &amp; System Architecture Blueprint
          </span>
          <p className="font-editorial italic text-xs text-[#6E5037] mt-0.5">
            Architectural schematic of AcadHub’s target platform structure (pre-launch — not a live product screenshot)
          </p>
        </div>
        <span className="font-archive text-[11px] text-[#76573C]">
          Scope: LASU Computer Science
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Tier 1: Academic Model */}
        <div className="lg:col-span-3 p-4 paper-inset flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 font-archive text-[10.5px] uppercase tracking-wider text-[#762F32]">
              <GitBranch className="w-3.5 h-3.5" />
              <span>Academic Model</span>
            </div>
            <h3 className="font-display text-sm text-[#3A2316]">University Structure</h3>
            <p className="font-editorial text-xs text-[#5A3D2B] leading-relaxed">
              Separate programme tracks linked by explicit course equivalence.
            </p>
          </div>
          <div className="space-y-2 font-archive text-[11px]">
            <div className="px-2.5 py-1.5 bg-[#F4EAD4] border border-[#4B3021]/22 flex items-center justify-between">
              <span className="text-[#3A2316]">Full-Time CS</span>
              <span className="text-[#76573C]">100L–500L</span>
            </div>
            <div className="px-2.5 py-1.5 bg-[#F4EAD4] border border-[#4B3021]/22 flex items-center justify-between">
              <span className="text-[#3A2316]">Part-Time CS</span>
              <span className="text-[#76573C]">100L–500L</span>
            </div>
          </div>
        </div>

        {/* Tier 2: Six Core Modules */}
        <div className="lg:col-span-6 p-4 paper-inset flex flex-col justify-between space-y-3">
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 font-archive text-[10.5px] uppercase tracking-wider text-[#762F32]">
              <Layers className="w-3.5 h-3.5" />
              <span>Six Core Product Modules</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { code: 'A', name: 'Course Library', tag: 'Curated Core' },
                { code: 'B', name: 'AI Learning', tag: 'Private Review' },
                { code: 'C', name: 'Exam Prep', tag: 'Practice Mode' },
                { code: 'D', name: 'Study Tools', tag: 'Timer & Logs' },
                { code: 'E', name: 'Study Matching', tag: 'Opt-In Groups' },
                { code: 'F', name: 'Admin & Analytics', tag: 'Governance' }
              ].map((mod) => (
                <div
                  key={mod.code}
                  className="p-2.5 rounded-[6px] bg-[#F6ECD8]/90 border border-[#4B3021]/22"
                >
                  <div className="font-archive text-[9.5px] text-[#762F32]">
                    Module {mod.code}
                  </div>
                  <div className="font-display text-xs text-[#362015] mt-0.5 leading-snug">
                    {mod.name}
                  </div>
                  <div className="font-archive text-[9.5px] text-[#6C4D35] mt-0.5">
                    {mod.tag}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-2.5 border-t border-[#4B3021]/18 flex flex-wrap items-center justify-between gap-2 font-archive text-[10px] text-[#6E5037]">
            <span>In-platform reading · Controlled offline access</span>
            <span>No student uploads at launch</span>
          </div>
        </div>

        {/* Tier 3: Full-Stack Foundation */}
        <div className="lg:col-span-3 p-4 paper-inset flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center gap-1.5 font-archive text-[10.5px] uppercase tracking-wider text-[#762F32]">
              <Database className="w-3.5 h-3.5" />
              <span>Technical Stack</span>
            </div>
            <h3 className="font-display text-sm text-[#3A2316] mt-1.5">
              Full-Stack Foundation
            </h3>
          </div>
          <div className="space-y-1.5 text-xs">
            {[
              { k: 'Client', v: 'React · TS · PWA' },
              { k: 'Backend', v: 'Supabase · PG' },
              { k: 'AI Layer', v: 'Gemini · Abstract' },
              { k: 'Billing', v: 'Paystack (Phased)' }
            ].map((row) => (
              <div
                key={row.k}
                className="px-2.5 py-1.5 bg-[#F4EAD4] border border-[#4B3021]/20 flex items-center justify-between gap-2"
              >
                <span className="font-editorial font-semibold text-[#3A2316]">{row.k}</span>
                <span className="font-archive text-[10px] text-[#6E5037]">{row.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Problem vs. Solution workflow contrast visual.
 */
export const FragmentedVsStructuredVisual: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="p-5 sm:p-6 paper-inset space-y-3.5">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#4B3021]/20">
          <span className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#76573C]">
            Current Student Reality
          </span>
          <span className="font-editorial italic text-xs text-[#6E5037]">
            Informal &amp; Fragmented
          </span>
        </div>
        <ul className="space-y-2.5 font-editorial text-sm text-[#4B3021]">
          {[
            'WhatsApp group chats with buried PDFs and broken links',
            'Personal folders passed informally between friends',
            'Unclear match between files and current course codes',
            'Disconnected timers, notes, and ad-hoc revision habits'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="font-archive text-xs text-[#76573C] mt-0.5">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-5 sm:p-6 paper-catalogue space-y-3.5">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#762F32]/25">
          <span className="font-archive text-[11px] uppercase tracking-[0.1em] text-[#762F32]">
            AcadHub Target Model
          </span>
          <span className="font-editorial italic text-xs text-[#6E5037]">
            Course-Centred Environment
          </span>
        </div>
        <ul className="space-y-2.5 font-editorial text-sm text-[#3A2316]">
          {[
            'Curated course library mapped to LASU CS 100L–500L',
            'Dedicated full-time and part-time programme structures',
            'In-platform reading adjacent to AI notes & exam practice',
            'Opt-in study tools and course-compatible study groups'
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="font-archive text-xs text-[#762F32] mt-0.5">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/**
 * Academic Programme Model diagram illustrating Full-Time vs Part-Time separation.
 */
export const AcademicProgrammeModelVisual: React.FC = () => {
  return (
    <div className="paper-catalogue p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#4B3021]/20">
        <div>
          <span className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
            Data Modelling Principle
          </span>
          <h3 className="font-display text-lg text-[#3A2316] mt-0.5">
            Separate Programme Structures with Explicit Course Equivalence
          </h3>
        </div>
        <span className="font-archive text-[11px] text-[#76573C]">
          LASU · Computer Science
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
        <div className="md:col-span-4 p-4 paper-inset space-y-2">
          <div className="font-archive text-[11px] uppercase tracking-wider text-[#3A2316]">
            Full-Time Programme
          </div>
          <div className="font-archive text-[11px] text-[#762F32]">
            100L · 200L · 300L · 400L · 500L
          </div>
          <p className="font-editorial text-xs text-[#5A3D2B] leading-relaxed">
            Owns its distinct semester sequencing, course offerings, and onboarding context.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col items-center justify-center text-center p-3 border border-dashed border-[#762F32]/45 bg-[#762F32]/[0.04]">
          <div className="flex items-center gap-1.5 font-archive text-[10.5px] uppercase tracking-wider text-[#762F32]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Equivalence Link</span>
          </div>
          <p className="font-editorial text-xs text-[#5A3D2B] mt-1 leading-snug">
            Maps shared academic content only where courses genuinely align.
          </p>
        </div>

        <div className="md:col-span-4 p-4 paper-inset space-y-2">
          <div className="font-archive text-[11px] uppercase tracking-wider text-[#3A2316]">
            Part-Time Programme
          </div>
          <div className="font-archive text-[11px] text-[#762F32]">
            100L · 200L · 300L · 400L · 500L
          </div>
          <p className="font-editorial text-xs text-[#5A3D2B] leading-relaxed">
            Represented independently so differing schedules and course sets never collide.
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * Interactive Full-Stack Technical Architecture Visualisation.
 */
export const AcadHubTechArchitectureDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState<AcadHubArchitectureLayer['id']>('backend');

  const selectedLayer =
    acadHubArchitectureLayers.find((layer) => layer.id === selectedId) ||
    acadHubArchitectureLayers[0];

  const getLayerIcon = (id: AcadHubArchitectureLayer['id']) => {
    switch (id) {
      case 'frontend':
        return <MonitorSmartphone className="w-4 h-4" />;
      case 'backend':
        return <Database className="w-4 h-4" />;
      case 'ai':
        return <Sparkles className="w-4 h-4" />;
      case 'payments':
        return <CreditCard className="w-4 h-4" />;
    }
  };

  return (
    <div className="paper-catalogue p-5 sm:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#4B3021]/22">
        <div>
          <span className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
            Interactive System Plate
          </span>
          <h3 className="font-display text-lg sm:text-xl text-[#3A2316] mt-0.5">
            Target Full-Stack System Topology
          </h3>
        </div>
        <div className="inline-flex items-center gap-1.5 font-archive text-[11px] text-[#6E5037]">
          <ShieldCheck className="w-4 h-4 text-[#762F32] shrink-0" />
          <span>Select any layer to inspect</span>
        </div>
      </div>

      {/* Topology Nodes */}
      <div className="grid grid-cols-1 lg:grid-cols-11 gap-3 items-stretch">
        <button
          type="button"
          onClick={() => setSelectedId('frontend')}
          className={`lg:col-span-3 text-left p-4 rounded-[10px] border transition-all cursor-pointer flex flex-col justify-between ${
            selectedId === 'frontend'
              ? 'bg-[#762F32]/[0.09] border-[#762F32] shadow-[inset_0_0_0_2px_rgba(246,236,216,0.75)]'
              : 'bg-[#F6ECD8]/85 border-[#4B3021]/26 hover:border-[#762F32]/60'
          }`}
        >
          <div>
            <div className="flex items-center justify-between font-archive text-[10.5px] text-[#6C4D35]">
              <span>01 · Client</span>
              {getLayerIcon('frontend')}
            </div>
            <div className="font-display text-sm text-[#362015] mt-1.5">Frontend &amp; PWA</div>
            <div className="font-archive text-[10.5px] text-[#5A3D2B] mt-1">
              React · TypeScript · Vite
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-dotted border-[#4B3021]/22 font-archive text-[10px] text-[#6C4D35]">
            Student &amp; Admin UI
          </div>
        </button>

        <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-[#6C4D35]">
          <div className="flex flex-col items-center gap-0.5">
            <span className="font-archive text-[9.5px]">API</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSelectedId('backend')}
          className={`lg:col-span-3 text-left p-4 rounded-[10px] border transition-all cursor-pointer flex flex-col justify-between ${
            selectedId === 'backend'
              ? 'bg-[#762F32]/[0.09] border-[#762F32] shadow-[inset_0_0_0_2px_rgba(246,236,216,0.75)]'
              : 'bg-[#F6ECD8]/85 border-[#4B3021]/26 hover:border-[#762F32]/60'
          }`}
        >
          <div>
            <div className="flex items-center justify-between font-archive text-[10.5px] text-[#6C4D35]">
              <span>02 · Core Backend</span>
              {getLayerIcon('backend')}
            </div>
            <div className="font-display text-sm text-[#362015] mt-1.5">Supabase &amp; PostgreSQL</div>
            <div className="font-archive text-[10.5px] text-[#5A3D2B] mt-1">
              Postgres · RBAC · Edge Fn
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-dotted border-[#4B3021]/22 font-archive text-[10px] text-[#6C4D35]">
            Server-side contracts
          </div>
        </button>

        <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-[#6C4D35]">
          <div className="flex flex-col items-center gap-0.5">
            <span className="font-archive text-[9.5px]">Server</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setSelectedId('ai')}
            className={`flex-1 text-left p-3.5 rounded-[10px] border transition-all cursor-pointer ${
              selectedId === 'ai'
                ? 'bg-[#762F32]/[0.09] border-[#762F32] shadow-[inset_0_0_0_2px_rgba(246,236,216,0.75)]'
                : 'bg-[#F6ECD8]/85 border-[#4B3021]/26 hover:border-[#762F32]/60'
            }`}
          >
            <div className="flex items-center justify-between font-archive text-[10px] text-[#6C4D35]">
              <span>03 · AI Services</span>
              {getLayerIcon('ai')}
            </div>
            <div className="font-display text-sm text-[#362015] mt-1">Gemini + Abstraction</div>
            <div className="font-archive text-[10px] text-[#5A3D2B] mt-0.5">
              Server-side · Decoupled
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedId('payments')}
            className={`flex-1 text-left p-3.5 rounded-[10px] border transition-all cursor-pointer ${
              selectedId === 'payments'
                ? 'bg-[#762F32]/[0.09] border-[#762F32] shadow-[inset_0_0_0_2px_rgba(246,236,216,0.75)]'
                : 'bg-[#F6ECD8]/85 border-[#4B3021]/26 hover:border-[#762F32]/60'
            }`}
          >
            <div className="flex items-center justify-between font-archive text-[10px] text-[#6C4D35]">
              <span>04 · Payments</span>
              {getLayerIcon('payments')}
            </div>
            <div className="font-display text-sm text-[#362015] mt-1">Paystack Integration</div>
            <div className="font-archive text-[10px] text-[#5A3D2B] mt-0.5">
              Phased monetisation
            </div>
          </button>
        </div>
      </div>

      {/* Inspector Panel */}
      <div className="p-5 paper-inset space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-archive text-[10.5px] uppercase tracking-wider text-[#76573C]">
              {selectedLayer.category} · {selectedLayer.statusTag}
            </div>
            <h4 className="font-display text-base sm:text-lg text-[#3A2316] mt-0.5">
              {selectedLayer.label}
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-archive text-[11px] text-[#762F32]">
            {selectedLayer.technologies.map((tech, idx) => (
              <React.Fragment key={tech}>
                <span>{tech}</span>
                {idx < selectedLayer.technologies.length - 1 && (
                  <span aria-hidden="true" className="text-[#76573C]">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <p className="font-editorial text-sm sm:text-[15px] text-[#4B3021] leading-relaxed">
          {selectedLayer.summary}
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1 font-editorial text-xs sm:text-sm text-[#5A3D2B]">
          {selectedLayer.responsibilities.map((resp, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="font-archive text-[#762F32] shrink-0">—</span>
              <span>{resp}</span>
            </li>
          ))}
        </ul>

        {selectedLayer.note && (
          <p className="font-archive text-[11px] text-[#6E5037] pt-2 border-t border-[#4B3021]/18">
            Note: {selectedLayer.note}
          </p>
        )}
      </div>

      <p className="font-editorial text-xs text-[#6E5037] leading-relaxed">
        <span className="font-archive uppercase tracking-wider text-[#3A2316] mr-2">
          Implementation Transparency:
        </span>
        The architecture above reflects current technical direction and system design decisions currently being refined ahead of implementation. Integrations such as Gemini AI services, Paystack billing, and offline caching are planned architectural components rather than completed production deployments.
      </p>
    </div>
  );
};
