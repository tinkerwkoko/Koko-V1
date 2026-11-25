import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  AlertTriangle,
  Eye,
  Network,
  Lock
} from 'lucide-react';
import { threadlineIdentity, threadlineWorkflowStages } from '../data/threadline';

/**
 * Interactive Worked Example Diagram (Section 4):
 * Styled as an archival financial ledger & multi-hop fund trace plate.
 */
export const ThreadlineWorkedExampleDiagram: React.FC = () => {
  const [viewMode, setViewMode] = useState<'connected' | 'isolated'>('connected');

  const isolatedRows = [
    { time: '09:02', route: 'Victim → Account A', amount: '₦500,000', note: 'Single inflow — appears ordinary' },
    { time: '09:06', route: 'Account A → Account B', amount: '₦250,000', note: 'Below typical single-tx threshold' },
    { time: '09:07', route: 'Account A → Account C', amount: '₦230,000', note: 'Reviewed separately from 09:06 row' },
    { time: '09:15', route: 'Account B → Account D', amount: '₦245,000', note: 'Separate counterparty log' },
    { time: '09:16', route: 'Account C → Account E', amount: '₦225,000', note: 'No automatic link to Victim’s ₦500k' }
  ];

  return (
    <div className="paper-dossier overflow-hidden">
      {/* Header & Interactive View Toggle */}
      <div className="p-5 sm:p-6 border-b border-[#4B3021]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#4B3021]/[0.04]">
        <div className="space-y-1">
          <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
            Exhibit A · Worked 14-Minute Fund Trail
          </div>
          <h3 className="font-display text-lg sm:text-xl text-[#3A2316]">
            ₦500,000 Transfer Split Across Five Connected Accounts
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Comparison view mode"
          className="inline-flex border border-[#4B3021]/35 bg-[#EFE2C8] self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'connected'}
            onClick={() => setViewMode('connected')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-archive text-[11px] tracking-[0.05em] transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'connected'
                ? 'bg-[#4B3021] text-[#F4EAD6]'
                : 'text-[#5A3D2B] hover:text-[#3A2316]'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Connected View</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'isolated'}
            onClick={() => setViewMode('isolated')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-archive text-[11px] tracking-[0.05em] transition-colors cursor-pointer whitespace-nowrap border-l border-[#4B3021]/30 ${
              viewMode === 'isolated'
                ? 'bg-[#4B3021] text-[#F4EAD6]'
                : 'text-[#5A3D2B] hover:text-[#3A2316]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Isolated Rows</span>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6">
        {viewMode === 'connected' ? (
          <div className="space-y-6">
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[660px] grid grid-cols-12 items-center gap-3">
                {/* Victim */}
                <div className="col-span-2">
                  <div className="p-3 bg-[#F4EAD4] border border-[#4B3021]/30 space-y-0.5">
                    <span className="font-archive text-[9.5px] uppercase tracking-wider text-[#76573C] block">
                      Origin
                    </span>
                    <div className="font-display text-sm text-[#3A2316]">Victim</div>
                    <div className="font-archive text-[10px] text-[#6E5037]">Source account</div>
                  </div>
                </div>

                {/* Arrow 1 */}
                <div className="col-span-2 flex flex-col items-center text-center">
                  <span className="font-archive text-xs font-bold text-[#762F32] tabular-nums">
                    ₦500,000
                  </span>
                  <div className="w-full flex items-center my-1">
                    <div className="h-[1.5px] flex-1 bg-[#762F32]" />
                    <ArrowRight className="w-3.5 h-3.5 text-[#762F32] -ml-1 shrink-0" />
                  </div>
                  <span className="font-archive text-[10px] text-[#6E5037] tabular-nums">
                    09:02
                  </span>
                </div>

                {/* Account A */}
                <div className="col-span-2">
                  <div className="p-3 bg-[#762F32]/10 border border-[#762F32] space-y-0.5">
                    <span className="font-archive text-[9.5px] uppercase tracking-wider text-[#762F32] block">
                      Hop 1 · Hub
                    </span>
                    <div className="font-display text-sm text-[#3A2316]">Account A</div>
                    <div className="font-archive text-[10px] text-[#5A3D2B] tabular-nums">
                      96% out in 5m
                    </div>
                  </div>
                </div>

                {/* Branches */}
                <div className="col-span-6 space-y-3.5">
                  {/* A -> B -> D */}
                  <div className="grid grid-cols-12 items-center gap-2">
                    <div className="col-span-3 flex flex-col items-center text-center">
                      <span className="font-archive text-[11px] text-[#762F32] tabular-nums">
                        ₦250,000
                      </span>
                      <div className="w-full flex items-center my-0.5">
                        <div className="h-[1.5px] flex-1 bg-[#762F32]/85" />
                        <ArrowRight className="w-3 h-3 text-[#762F32] -ml-1 shrink-0" />
                      </div>
                      <span className="font-archive text-[9.5px] text-[#6E5037] tabular-nums">
                        09:06 (+4m)
                      </span>
                    </div>

                    <div className="col-span-3 p-2.5 bg-[#F4EAD4] border border-[#762F32]/50">
                      <div className="font-archive text-[9.5px] uppercase text-[#76573C]">Hop 2</div>
                      <div className="font-display text-sm text-[#3A2316]">Account B</div>
                    </div>

                    <div className="col-span-3 flex flex-col items-center text-center">
                      <span className="font-archive text-[11px] text-[#4B3021] tabular-nums">
                        ₦245,000
                      </span>
                      <div className="w-full flex items-center my-0.5">
                        <div className="h-[1px] flex-1 border-t border-dashed border-[#4B3021]/60" />
                        <ArrowRight className="w-3 h-3 text-[#6E5037] -ml-1 shrink-0" />
                      </div>
                      <span className="font-archive text-[9.5px] text-[#6E5037] tabular-nums">
                        09:15 (+9m)
                      </span>
                    </div>

                    <div className="col-span-3 p-2.5 bg-[#EFE2C8] border border-dashed border-[#4B3021]/45">
                      <div className="font-archive text-[9.5px] uppercase text-[#76573C]">Cash-out</div>
                      <div className="font-display text-sm text-[#3A2316]">Account D</div>
                    </div>
                  </div>

                  {/* A -> C -> E */}
                  <div className="grid grid-cols-12 items-center gap-2">
                    <div className="col-span-3 flex flex-col items-center text-center">
                      <span className="font-archive text-[11px] text-[#762F32] tabular-nums">
                        ₦230,000
                      </span>
                      <div className="w-full flex items-center my-0.5">
                        <div className="h-[1.5px] flex-1 bg-[#762F32]/85" />
                        <ArrowRight className="w-3 h-3 text-[#762F32] -ml-1 shrink-0" />
                      </div>
                      <span className="font-archive text-[9.5px] text-[#6E5037] tabular-nums">
                        09:07 (+5m)
                      </span>
                    </div>

                    <div className="col-span-3 p-2.5 bg-[#F4EAD4] border border-[#762F32]/50">
                      <div className="font-archive text-[9.5px] uppercase text-[#76573C]">Hop 2</div>
                      <div className="font-display text-sm text-[#3A2316]">Account C</div>
                    </div>

                    <div className="col-span-3 flex flex-col items-center text-center">
                      <span className="font-archive text-[11px] text-[#4B3021] tabular-nums">
                        ₦225,000
                      </span>
                      <div className="w-full flex items-center my-0.5">
                        <div className="h-[1px] flex-1 border-t border-dashed border-[#4B3021]/60" />
                        <ArrowRight className="w-3 h-3 text-[#6E5037] -ml-1 shrink-0" />
                      </div>
                      <span className="font-archive text-[9.5px] text-[#6E5037] tabular-nums">
                        09:16 (+9m)
                      </span>
                    </div>

                    <div className="col-span-3 p-2.5 bg-[#EFE2C8] border border-dashed border-[#4B3021]/45">
                      <div className="font-archive text-[9.5px] uppercase text-[#76573C]">Cash-out</div>
                      <div className="font-display text-sm text-[#3A2316]">Account E</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#4B3021]/20">
              <div className="space-y-1">
                <span className="font-archive text-[10.5px] uppercase tracking-wider text-[#762F32]">
                  Pattern Surfaced
                </span>
                <p className="font-editorial text-sm text-[#4B3021] leading-relaxed">
                  Rapid pass-through + fan-out split: ₦480,000 of ₦500,000 leaves Account A within 5 minutes across two secondary accounts.
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-archive text-[10.5px] uppercase tracking-wider text-[#762F32]">
                  Timeline Reconstructed
                </span>
                <p className="font-editorial text-sm text-[#4B3021] leading-relaxed">
                  Full chain from initial victim transfer (09:02) to dual cash-out hops (09:15 &amp; 09:16) spans 14 minutes.
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-archive text-[10.5px] uppercase tracking-wider text-[#762F32]">
                  Investigator Outcome
                </span>
                <p className="font-editorial text-sm text-[#4B3021] leading-relaxed">
                  Five disconnected rows consolidate into one inspectable network and evidence timeline for human review.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="font-editorial text-sm text-[#5A3D2B] leading-relaxed">
              Without account-relationship mapping, investigators review disconnected transaction rows across separate screens. Each line looks modest on its own:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#4B3021]/30 font-archive text-[10.5px] uppercase tracking-wider text-[#76573C]">
                    <th className="py-2 pr-4 font-normal">Time</th>
                    <th className="py-2 pr-4 font-normal">Ledger Entry</th>
                    <th className="py-2 pr-4 font-normal text-right">Amount</th>
                    <th className="py-2 font-normal">What Isolated Review Sees</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#4B3021]/15">
                  {isolatedRows.map((row) => (
                    <tr key={`${row.time}-${row.route}`}>
                      <td className="py-2.5 pr-4 font-archive text-xs text-[#6E5037] tabular-nums whitespace-nowrap">
                        {row.time}
                      </td>
                      <td className="py-2.5 pr-4 font-editorial font-semibold text-[#3A2316] whitespace-nowrap">
                        {row.route}
                      </td>
                      <td className="py-2.5 pr-4 font-archive text-xs text-[#3A2316] text-right tabular-nums whitespace-nowrap">
                        {row.amount}
                      </td>
                      <td className="py-2.5 font-editorial text-xs sm:text-sm text-[#5A3D2B]">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Accuracy Caveat */}
        <div className="mt-5 p-4 bg-[#F4EAD4]/80 border border-[#4B3021]/22 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-[#762F32] shrink-0 mt-0.5" />
          <p className="font-editorial text-xs sm:text-[13px] text-[#4B3021] leading-relaxed">
            <strong className="font-semibold text-[#3A2316]">Qualification:</strong>{' '}
            This ₦500,000 scenario is an illustrative worked example explaining multi-hop layering. In real Nigerian banking operations, external receiving accounts sit at other banks and appear in a single bank’s records only as counterparty references (account number and bank code), not full external histories.
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * 3-Stage Investigation Workflow (Spot it -> Connect it -> Explain it)
 */
export const ThreadlineThreeStageWorkflow: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {threadlineWorkflowStages.map((stage, idx) => (
        <div
          key={stage.step}
          className="paper-catalogue p-5 sm:p-6 flex flex-col justify-between space-y-4"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
                Stage {stage.step} · {stage.name}
              </span>
              {idx < threadlineWorkflowStages.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-[#76573C] hidden lg:block" />
              )}
            </div>
            <h3 className="font-display text-lg text-[#3A2316] leading-snug">
              {stage.headline}
            </h3>
            <p className="font-editorial text-sm text-[#5A3D2B] leading-relaxed">
              {stage.description}
            </p>
          </div>

          <ul className="space-y-2 pt-3 border-t border-[#4B3021]/18">
            {stage.signals.map((signal) => (
              <li
                key={signal}
                className="flex items-start gap-2 font-editorial text-xs sm:text-[13px] text-[#4B3021] leading-relaxed"
              >
                <span className="font-archive text-[#762F32] shrink-0">—</span>
                <span>{signal}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

/**
 * Human-in-the-Loop "Who Decides" Governance Chain
 */
export const ThreadlineWhoDecidesFlow: React.FC = () => {
  const steps = [
    {
      step: '01',
      owner: 'Threadline',
      title: 'Flags & explains',
      detail: 'Surfaces connected accounts, multi-hop trails, and plain-language prioritisation reasons.',
      highlight: true
    },
    {
      step: '02',
      owner: 'Fraud Analyst',
      title: 'Reviews evidence',
      detail: 'Inspects transaction context, lookalike checks, and assembled case documentation.',
      highlight: false
    },
    {
      step: '03',
      owner: 'Bank Governance',
      title: 'Bank’s approval process',
      detail: 'Applies internal supervisor sign-off, maker-checker rules, and escalation policies.',
      highlight: false
    },
    {
      step: '04',
      owner: 'Bank Systems',
      title: 'Hold, escalate, or monitor',
      detail: 'Any action occurs solely inside the bank’s own core or compliance systems.',
      highlight: false
    }
  ];

  return (
    <div className="paper-dossier p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#4B3021]/25">
        <div className="space-y-1">
          <div className="font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
            Governance Boundary · Who Decides
          </div>
          <h3 className="font-display text-lg sm:text-xl text-[#3A2316]">
            Human-in-the-loop by design — Threadline never acts on its own
          </h3>
        </div>
        <span className="archive-stamp text-[10px] self-start sm:self-auto gap-1.5">
          <Lock className="w-3 h-3" />
          <span>Decision-Support Only</span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((item) => (
          <div
            key={item.step}
            className={`p-4 border space-y-2 ${
              item.highlight
                ? 'bg-[#762F32]/[0.07] border-[#762F32]/45'
                : 'bg-[#F4EAD4]/80 border-[#4B3021]/22'
            }`}
          >
            <div className="font-archive text-[10px] uppercase tracking-[0.1em] text-[#76573C]">
              {item.step} · {item.owner}
            </div>
            <h4 className="font-display text-sm text-[#3A2316]">{item.title}</h4>
            <p className="font-editorial text-xs sm:text-[13px] text-[#5A3D2B] leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Embedded Pitch Deck Viewer + Companion Documentation Access
 */
export const ThreadlinePitchDeckEmbed: React.FC = () => {
  return (
    <div className="paper-dossier overflow-hidden">
      {/* Toolbar */}
      <div className="p-5 sm:p-6 border-b border-[#4B3021]/25 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#4B3021]/[0.04]">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-archive text-[11px] uppercase tracking-[0.12em] text-[#762F32]">
            <FileText className="w-3.5 h-3.5" />
            <span>Embedded Artifact · 11-Slide Pitch Deck (PDF)</span>
          </div>
          <h3 className="font-display text-lg text-[#3A2316]">
            Threadline — See Beyond the Transaction
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={threadlineIdentity.pitchDeckUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-letterpress"
          >
            <span>Open PDF in New Tab</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={threadlineIdentity.pitchDeckUrl}
            download="Threadline_PitchDeck.pdf"
            className="btn-outline-ink"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Deck</span>
          </a>
        </div>
      </div>

      {/* Responsive PDF Viewport */}
      <div className="w-full bg-[#DFCCA8]">
        <object
          data={`${threadlineIdentity.pitchDeckUrl}#view=FitH`}
          type="application/pdf"
          className="w-full h-[500px] sm:h-[620px] lg:h-[700px] block"
          aria-label="Threadline Pitch Deck PDF viewer"
        >
          <iframe
            src={`${threadlineIdentity.pitchDeckUrl}#view=FitH`}
            title="Threadline Pitch Deck"
            className="w-full h-[500px] sm:h-[620px] lg:h-[700px] border-0"
          />
          <div className="p-8 text-center">
            <p className="font-editorial text-sm text-[#4B3021]">
              Your browser does not display inline PDF previews. Use the buttons above to open or download the Threadline Pitch Deck directly.
            </p>
          </div>
        </object>
      </div>

      {/* Companion Documentation Reference */}
      <div className="p-5 sm:p-6 border-t border-[#4B3021]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F4EAD4]/70">
        <div className="space-y-1">
          <div className="font-archive text-[10.5px] uppercase tracking-[0.12em] text-[#76573C]">
            Supporting Documentation Suite
          </div>
          <p className="font-editorial text-sm text-[#4B3021]">
            Includes Market Research, PRD v2.2, GTM &amp; Brand Strategy, Backend Tech Spec, Database Schema Spec, API Contracts, and Discovery Interview Guide.
          </p>
        </div>
        <a
          href={threadlineIdentity.documentationUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-outline-ink shrink-0 self-start sm:self-auto"
        >
          <span>View Full Documentation PDF</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
