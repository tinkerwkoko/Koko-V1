export interface ThreadlineProblemPoint {
  title: string;
  detail: string;
}

export interface ThreadlineWorkflowStage {
  step: string;
  name: string;
  headline: string;
  description: string;
  signals: string[];
}

export interface ThreadlineCapability {
  title: string;
  summary: string;
  stage: 'In Progress' | 'Planned';
}

export interface ThreadlineDecision {
  number: string;
  title: string;
  decision: string;
  rationale: string;
}

export interface ThreadlineTechGroup {
  statusLabel: 'Architecture Decisions' | 'Implementation in Progress' | 'Future Considerations';
  summary: string;
  items: {
    area: string;
    detail: string;
  }[];
}

export interface ThreadlineGtmStage {
  step: string;
  name: string;
  active?: boolean;
  summary: string;
}

export interface ThreadlineStakeholderGroup {
  group: string;
  roles: string;
  focus: string;
}

export interface ThreadlineMetric {
  metric: string;
  purpose: string;
}

export interface ThreadlineScenarioRow {
  scenario: string;
  hoursSavedPerCase: string;
  monthlySavings: string;
  annualSavings: string;
}

export interface ThreadlineBudgetItem {
  category: string;
  allocation: string;
  basis: string;
}

export interface ThreadlineRisk {
  risk: string;
  mitigation: string;
}

export interface ThreadlineMilestoneBlock {
  window: string;
  focus: string;
  deliverables: string[];
}

export const threadlineIdentity = {
  product: 'Threadline',
  tagline: 'See beyond the transaction.',
  category: 'B2B Fraud Investigation & Intelligence Platform',
  market: 'Nigerian commercial banks',
  role: 'Product Manager & Business Analyst',
  team: 'Team Dark Matrix — 6 developers & 1 Product Manager',
  status: 'In Development',
  pitchDeckUrl: '/assets/aistudio/Threadline_PitchDeck_900bb31c.pdf',
  documentationUrl: '/assets/aistudio/ThreadLine_Documentation_e9440155.pdf'
};

export const threadlineNonGoals: string[] = [
  'Does not replace existing bank fraud-monitoring or AML compliance systems',
  'Does not autonomously freeze accounts or block customer transactions',
  'Does not determine legal guilt or issue automated enforcement verdicts',
  'Does not auto-submit Suspicious Transaction Reports (STRs) without bank review'
];

export const threadlineCbnContext = {
  source: 'Central Bank of Nigeria (CBN) — Nigeria Payments System Vision 2028 (2020–2025 industry figures)',
  attemptedTotal: '₦187.79bn',
  actualLossTotal: '₦134.48bn',
  lossRate: '72%',
  year2025Loss: '₦25.85bn',
  caveat:
    'These are CBN industry-wide Nigerian payments figures, not numbers from any specific bank. The 2024 total includes a one-off ~₦30bn internal fraud case; excluding that outlier, 2024 losses were roughly ₦22bn, and losses increased every year prior to 2025.'
};

export const threadlineProblemPoints: ThreadlineProblemPoint[] = [
  {
    title: 'Stolen funds split and hop across multiple accounts within minutes',
    detail:
      'In modern transfer-fraud schemes, money rarely stops in the first receiving account. Funds are rapidly divided into smaller transfers across intermediary mule accounts before being withdrawn or routed out of the bank.'
  },
  {
    title: 'Isolated transaction inspection hides the broader pattern',
    detail:
      'Reviewed individually, a ₦250,000 or ₦230,000 transfer can look routine against standard single-transaction thresholds. Suspicious intent often only becomes clear when connected accounts, timestamps, and fund splits are examined together.'
  },
  {
    title: 'Investigation workflows are fragmented across disconnected screens',
    detail:
      'Fraud investigators routinely cross-reference core banking screens, alert queues, account profiles, channel logs, and spreadsheets manually to reconstruct what happened around a single escalated alert.'
  },
  {
    title: 'Manual fund-flow tracing slows response and burns analyst capacity',
    detail:
      'Rebuilding multi-hop trails and identifying linked accounts by hand consumes hours per case—reducing how many genuine fraud networks an investigation team can trace before funds dissipate.'
  },
  {
    title: 'Evidence must be explainable and reviewable for bank governance',
    detail:
      'Even when an investigator identifies a suspicious network, findings must be organised into a clear, chronological, auditable case package that supervisors, risk officers, or compliance teams can review and act upon.'
  }
];

export const threadlineWorkflowStages: ThreadlineWorkflowStage[] = [
  {
    step: '01',
    name: 'Spot it',
    headline: 'Flag unusual multi-transaction patterns and enrich existing alerts',
    description:
      'Ingest transaction feeds and existing source alerts to detect behavioural signals that single-transaction checks often miss, while preserving full provenance between bank-originated alerts and Threadline-generated signals.',
    signals: [
      'Rapid pass-through movement (funds received and moved out within minutes)',
      'Fan-out splitting and fan-in aggregation across connected accounts',
      'Velocity spikes and circular movement patterns'
    ]
  },
  {
    step: '02',
    name: 'Connect it',
    headline: 'Map account relationships and reconstruct candidate fund flows',
    description:
      'Follow how funds travel across internal accounts and limited external counterparty references over bounded hops and time windows, surfacing connected activity in one navigable view.',
    signals: [
      'Bounded multi-hop fund-flow tracing around a flagged alert or seed account',
      'Clear separation between internal bank accounts and external counterparty references',
      'Consolidated view of related alerts tied to the same underlying account network'
    ]
  },
  {
    step: '03',
    name: 'Explain it',
    headline: 'Prioritise with plain-language reasons and assemble reviewable cases',
    description:
      'Rank investigation queues with explicit, inspectable reason codes, consolidate duplicate or related signals into structured cases, and export evidence packs ready for internal review.',
    signals: [
      'Rule-based, explainable prioritisation reasons attached to every ranked alert',
      'Structured case workspace for analyst notes, timelines, and linked evidence',
      'Exportable investigation summaries supporting bank approval and compliance workflows'
    ]
  }
];

export const threadlineCapabilities: ThreadlineCapability[] = [
  {
    title: 'Transaction & Source-Alert Ingestion',
    summary:
      'Structured ingestion of bank transaction records and upstream fraud/AML alerts, preserving clear separation between original bank alerts and Threadline analytical signals.',
    stage: 'In Progress'
  },
  {
    title: 'Multi-Account Fund-Flow Tracing',
    summary:
      'Bounded graph traversal reconstructing candidate multi-hop fund movements across internal accounts and external counterparty references (account number + bank code).',
    stage: 'In Progress'
  },
  {
    title: 'Account-Relationship Network View',
    summary:
      'Interactive inspection of linked accounts, directional transfer edges, amounts, timestamps, and channels so investigators can understand relationships without hopping across screens.',
    stage: 'In Progress'
  },
  {
    title: 'Explainable Rule-Based Alert Prioritisation',
    summary:
      'Transparent scoring and queue ranking backed by explicit pattern rules (pass-through, fan-out, fan-in, velocity, circularity) with human-readable reasons rather than black-box verdicts.',
    stage: 'In Progress'
  },
  {
    title: 'Related-Alert Consolidation & Case Management',
    summary:
      'Grouping duplicate or linked alerts into unified investigation cases with structured status transitions, investigator notes, and linked transaction evidence.',
    stage: 'In Progress'
  },
  {
    title: 'Evidence Pack & Investigation Report Export',
    summary:
      'Generating reviewable chronological summaries and supporting evidence packs formatted for supervisor sign-off, escalation, or compliance referral.',
    stage: 'In Progress'
  },
  {
    title: 'Governance Controls & Tamper-Evident Audit Trails',
    summary:
      'Role-based access control (RBAC), multi-factor authentication (MFA), maker-checker approval hooks, and immutable audit logging of analyst actions.',
    stage: 'Planned'
  },
  {
    title: 'Bank System Integration Adapters & Anomaly-Detection Evaluation',
    summary:
      'Configurable adapters for existing bank fraud-monitoring/AML tools and measured evaluation of anomaly detection alongside rule-based scoring after baseline validation.',
    stage: 'Planned'
  }
];

export const threadlineDiscoveryPillars = [
  {
    label: 'Banking Specialist Interviews',
    headline: 'Three domain practitioners interviewed across risk, fraud, and security',
    detail:
      'Structured discovery conversations with a risk analyst, a fraud analyst, and a cybersecurity specialist shaped how Threadline models investigation queues, manual tracing friction, evidence handoffs, and institutional security boundaries (dedicated hosting, data ownership, access controls, and auditability).'
  },
  {
    label: 'Public Customer Context',
    headline: 'End-customer survey and platform feedback illustrating the human cost',
    detail:
      'Public customer feedback and survey responses highlighted the frustration and financial harm when stolen transfers vanish across accounts faster than teams can trace them. Consumers are not Threadline’s buyer—Threadline is strictly B2B for banks—but this context grounded the urgency of faster, clearer investigation workflows.'
  },
  {
    label: 'Early Bank Prospect Engagement',
    headline: 'Initial validation conversations with Zenith Bank (prospect, not signed pilot)',
    detail:
      'Early validation engagement with Zenith Bank informed commercial positioning, deployment expectations, and workflow fit for Tier-1 Nigerian commercial banking environments. This is strictly an early prospect and validation relationship—not a signed pilot, paid customer, or purchase commitment.'
  }
];

export const threadlineSyntheticSpecs = [
  { label: 'Artificial Transactions', value: '5.0m', note: 'Simulated volume' },
  { label: 'Artificial Accounts', value: '200,000', note: 'Internal & counterparty graph' },
  { label: 'Simulated Horizon', value: '60 days', note: 'Continuous time window' },
  { label: 'Planted Fraud Share', value: '< 1%', note: 'Realistic class imbalance' }
];

export const threadlineSyntheticChannels: string[] = [
  'NIP inter-bank transfers',
  'USSD banking transfers',
  'POS terminal transactions',
  'Mobile banking app transfers',
  'Internet banking transfers'
];

export const threadlineHardNegatives: { pattern: string; whyItMatters: string }[] = [
  {
    pattern: 'Payroll disbursements to many staff',
    whyItMatters:
      'High fan-out from one corporate account to dozens or hundreds of accounts looks superficially like split-transfer layering unless cadence, regularity, and account context are handled carefully.'
  },
  {
    pattern: 'Active traders paid by many customers',
    whyItMatters:
      'High fan-in followed by regular supplier transfers resembles mule aggregation if rules ignore normal merchant turnover and narration signals.'
  },
  {
    pattern: 'Cooperative & church collections',
    whyItMatters:
      'Periodic pooled inflows from many members followed by lump-sum disbursements test whether prioritisation logic separates community pooling from coordinated fraud sweeps.'
  },
  {
    pattern: 'Month-end business & salary surges',
    whyItMatters:
      'Predictable calendar volume spikes test whether velocity thresholds avoid flooding investigators with false positives every last week of the month.'
  }
];

export const threadlineTechGroups: ThreadlineTechGroup[] = [
  {
    statusLabel: 'Architecture Decisions',
    summary:
      'Core architectural and enterprise boundaries established across the PRD, Backend Tech Spec, Database Schema Spec, and API Contract Spec before scaling implementation.',
    items: [
      {
        area: 'Modular Monolith & Authoritative Relational Store',
        detail:
          'Structured as a modular monolith backed by PostgreSQL as the authoritative system of record for transactions, alerts, cases, evidence, and audit events—reducing operational complexity for bank-hosted enterprise environments.'
      },
      {
        area: 'Bounded Graph-Based Fund-Flow Analysis',
        detail:
          'Fund-flow reconstruction operates on bounded local subgraphs (constrained hop depth and time windows) rather than loading an entire bank’s transaction graph into memory, keeping queries predictable and auditable.'
      },
      {
        area: 'Strict Internal vs External Counterparty Modelling',
        detail:
          'Distinguishes internal bank accounts (with full transaction history) from external counterparty accounts at other banks (known only by account number and bank code), preventing fabricated cross-bank visibility.'
      },
      {
        area: 'Dedicated Bank-Controlled Deployment & Data Ownership',
        detail:
          'Designed for dedicated deployment inside bank-controlled infrastructure (on-premises or bank-approved private cloud). The bank retains full ownership of all customer, transaction, alert, and case data; Threadline retains its reusable core software IP.'
      }
    ]
  },
  {
    statusLabel: 'Implementation in Progress',
    summary:
      'Foundational workflows and specifications currently being built and refined by Team Dark Matrix (6 developers + 1 PM).',
    items: [
      {
        area: 'Synthetic Data Generator & Ingestion Pipeline',
        detail:
          'Deterministic, seed-reproducible synthetic Nigerian banking dataset generator (NIP, USSD, POS, mobile, internet channels with realistic messy narrations) feeding the ingestion and normalisation pipeline.'
      },
      {
        area: 'OpenAPI REST Contracts & Asynchronous Analysis Jobs',
        detail:
          'Formal API contract specifications connecting the investigation workspace to background jobs for pattern detection, bounded graph construction, alert consolidation, and queue ranking.'
      },
      {
        area: 'Explainable Scoring, Network View & Case Workspace',
        detail:
          'Rule-based prioritisation outputs paired with plain-language reason codes, interactive relationship views, case notes, and structured report export.'
      }
    ]
  },
  {
    statusLabel: 'Future Considerations',
    summary:
      'Enterprise hardening and post-MVP extensions scoped deliberately for pilot readiness and subsequent bank licensing phases.',
    items: [
      {
        area: 'Enterprise Security Controls & Governance Hardening',
        detail:
          'Tokenised customer identifiers, encryption in transit and at rest, granular RBAC, MFA, maker-checker approval flows, tamper-evident audit logs, and independent security review prior to bank pilot.'
      },
      {
        area: 'Bank System Integration Adapters',
        detail:
          'Production connectors to ingest alerts and transaction extracts from existing bank fraud-monitoring and AML suites without disrupting live transaction authorisation paths.'
      },
      {
        area: 'Evaluated Anomaly Detection Layer',
        detail:
          'Benchmarking statistical or ML anomaly detection alongside explainable rules once empirical baselines are established—keeping every signal inspectable by human analysts.'
      }
    ]
  }
];

export const threadlineDecisions: ThreadlineDecision[] = [
  {
    number: '01',
    title: 'Complement existing fraud & AML systems instead of replacing them',
    decision:
      'Position Threadline strictly as an investigation and intelligence layer that sits alongside a bank’s existing real-time fraud-monitoring and AML platforms.',
    rationale:
      'Banks have multi-year investments and regulatory obligations tied to existing monitoring engines (consistent with CBN March 2026 Baseline Standards recognising separate fraud and AML layers exchanging signals; Threadline makes no claim of CBN certification). Rip-and-replace pitches stall in procurement; an investigation layer addresses the specific post-alert tracing bottleneck.'
  },
  {
    number: '02',
    title: 'Focus MVP on relationships, fund flows, connected activity & evidence',
    decision:
      'Anchor the MVP on four core investigator needs: account relationships, candidate multi-hop fund-flow reconstruction, consolidated connected activity, and structured evidence packaging.',
    rationale:
      'Attempting to build real-time payment blocking, full enterprise AML case management, and automated regulatory filing in v1 would dilute focus and create unacceptable operational risk.'
  },
  {
    number: '03',
    title: 'Start validation with authorised or realistic synthetic datasets',
    decision:
      'Build and test the ingestion pipeline, graph logic, and prioritisation rules on a 5m-transaction synthetic Nigerian banking dataset before requesting live or historical bank extracts.',
    rationale:
      'Banks cannot hand over sensitive customer transaction data to an unverified tool. Realistic synthetic testing—including hard-negative lookalikes—lets the team prove engineering discipline and evaluation methodology first.'
  },
  {
    number: '04',
    title: 'Prioritise explainable rule-based scoring over opaque black-box ML for MVP',
    decision:
      'Use transparent, rule-based prioritisation with explicit human-readable reasons as the MVP scoring engine, evaluating anomaly detection as a measured addition later.',
    rationale:
      'In banking investigations, an alert score without a clear explanation cannot be defended to a supervisor, compliance officer, or auditor. Explainability is a product requirement, not an afterthought.'
  },
  {
    number: '05',
    title: 'Measure false-positive reduction against baselines—never promise it upfront',
    decision:
      'Treat precision, duplicate consolidation, and false-positive reduction as metrics to benchmark empirically during synthetic testing and bank pilots rather than pre-testing marketing promises.',
    rationale:
      'Experienced fraud heads distrust vendor guarantees made without seeing their bank’s transaction mix. Honest baseline measurement builds institutional credibility.'
  },
  {
    number: '06',
    title: 'Keep human analysts firmly in control of every decision and action',
    decision:
      'Design Threadline strictly as decision support: it flags, connects, and explains, while analysts review evidence and act exclusively through the bank’s established systems and approval processes.',
    rationale:
      'Freezing a legitimate business account erroneously carries severe legal, reputational, and customer-harm consequences. Keeping enforcement outside Threadline reduces risk and matches how bank governance actually works.'
  },
  {
    number: '07',
    title: 'Account for dedicated bank-controlled deployment and clean IP boundaries early',
    decision:
      'Architect from the start for bank-controlled hosting (on-premises or bank-approved private cloud), strict bank data ownership, access controls, encryption, and audit logs while retaining reusable core Threadline IP.',
    rationale:
      'Retrofitting multi-tenant SaaS assumptions into a regulated Nigerian commercial bank environment is costly. Addressing hosting, data sovereignty, and IP boundaries during specification avoids late architectural rework.'
  }
];

export const threadlineGtmStages: ThreadlineGtmStage[] = [
  {
    step: '01',
    name: 'Validate',
    active: true,
    summary:
      'Current stage: deepen workflow validation with banking fraud, risk, and security practitioners while building and testing the core MVP against synthetic Nigerian banking data.'
  },
  {
    step: '02',
    name: 'Demonstrate',
    summary:
      'Walk bank fraud leaders and technical stakeholders through a working end-to-end investigation workspace using realistic synthetic fraud chains and legitimate lookalike scenarios.'
  },
  {
    step: '03',
    name: 'Pilot',
    summary:
      'Run a scoped, time-boxed evaluation with a participating bank (on historical or authorised data within bank-approved security boundaries) to measure analyst time saved and alert precision against baselines.'
  },
  {
    step: '04',
    name: 'License',
    summary:
      'Convert validated pilot outcomes into commercial enterprise agreements covering licensing, implementation, and annual maintenance & support.'
  }
];

export const threadlineStakeholders: ThreadlineStakeholderGroup[] = [
  {
    group: 'Economic Sponsors',
    roles: 'Head of Fraud Management, supported by Chief Risk Officer (CRO)',
    focus: 'Investigation turnaround speed, analyst workload capacity, loss mitigation support, and pilot ROI.'
  },
  {
    group: 'Technical & Security',
    roles: 'CISO, CIO / CTO, Enterprise Architecture & IT Infrastructure',
    focus: 'Dedicated bank-controlled hosting, data protection, RBAC/MFA, encryption, auditability, and integration boundaries.'
  },
  {
    group: 'Approval Gatekeepers',
    roles: 'Compliance, Legal & Procurement',
    focus: 'Regulatory alignment, human-in-the-loop governance, data ownership terms, IP clauses, and vendor due diligence.'
  },
  {
    group: 'Primary Users',
    roles: 'Fraud Investigators & Financial-Crime Analysts',
    focus: 'Clearer alert prioritisation, faster multi-hop fund tracing, fewer duplicate alerts, and streamlined evidence packaging.'
  }
];

export const threadlineMetrics: ThreadlineMetric[] = [
  {
    metric: 'Precision at Top 50 Alerts',
    purpose: 'Measures how many of the highest-ranked alerts represent genuinely suspicious activity worth analyst time.'
  },
  {
    metric: 'Minutes per Case',
    purpose: 'Tracks total end-to-end analyst investigation time from opening an alert to completing a reviewable case summary.'
  },
  {
    metric: 'Time to Find Linked Accounts',
    purpose: 'Measures how quickly an investigator identifies connected accounts and candidate multi-hop fund paths.'
  },
  {
    metric: 'Duplicates Merged',
    purpose: 'Quantifies how effectively fragmented alerts tied to the same underlying account network are consolidated into one case.'
  },
  {
    metric: 'Recall of Known Suspicious Cases',
    purpose: 'Verifies that prioritisation and noise reduction do not drop known fraudulent schemes from investigator visibility.'
  }
];

export const threadlineFinancialScenarios: ThreadlineScenarioRow[] = [
  {
    scenario: 'Cautious',
    hoursSavedPerCase: '1 hour',
    monthlySavings: '₦1.6m',
    annualSavings: '₦19.2m'
  },
  {
    scenario: 'Base',
    hoursSavedPerCase: '2 hours',
    monthlySavings: '₦3.2m',
    annualSavings: '₦38.4m'
  },
  {
    scenario: 'Strong',
    hoursSavedPerCase: '3 hours',
    monthlySavings: '₦4.8m',
    annualSavings: '₦57.6m'
  }
];

export const threadlineBudgetBreakdown: ThreadlineBudgetItem[] = [
  {
    category: 'Team (Engineering & Product)',
    allocation: '₦10.5m',
    basis: '7 team members × 3 months × ₦500k'
  },
  {
    category: 'AI Model Subscriptions',
    allocation: '₦3.5m',
    basis: 'Claude Team seats (7 × $125 × 3 months) supporting engineering & analysis velocity'
  },
  {
    category: 'Security & Legal Review',
    allocation: '₦2.0m',
    basis: 'Security architecture review, data-governance & enterprise contract readiness'
  },
  {
    category: 'Cloud Infrastructure, Compute & Tooling',
    allocation: '₦1.5m',
    basis: 'Staging environments, synthetic 5m-row dataset compute, and build tooling'
  },
  {
    category: 'Discovery, Pilot Prep & Sales',
    allocation: '₦1.2m',
    basis: 'Stakeholder demos, bank pilot preparation, and validation logistics'
  },
  {
    category: 'Contingency (~10%)',
    allocation: '₦1.9m',
    basis: 'Buffer for infrastructure, testing, or security remediation overruns'
  }
];

export const threadlineRisks: ThreadlineRisk[] = [
  {
    risk: 'Synthetic test data may not fully reflect real banking behaviour',
    mitigation:
      'Incorporate Nigerian payment rails (NIP, USSD, POS, mobile, internet), messy narrations, external counterparty limits, and realistic class imbalance (<1%)—then treat synthetic findings strictly as pre-pilot engineering benchmarks until validated on bank-authorised data.'
  },
  {
    risk: 'Legitimate high-volume customers can resemble fraud patterns',
    mitigation:
      'Explicitly build and test hard-negative lookalike scenarios (payroll runs, busy traders, cooperatives, church collections, month-end surges) and attach plain-language explanations so analysts can rapidly distinguish legitimate business activity.'
  },
  {
    risk: 'Exposure or mishandling of sensitive financial data',
    mitigation:
      'Architect for bank-controlled hosting (on-premises or bank-approved private cloud), tokenised customer identifiers, encryption in transit and at rest, RBAC, MFA, and tamper-evident audit trails, backed by an independent security review before any bank pilot.'
  },
  {
    risk: 'Automated analysis errors causing wrongful customer harm',
    mitigation:
      'Enforce strict human-in-the-loop governance: Threadline never freezes accounts, blocks transfers, determines guilt, or auto-submits STRs. Analysts review evidence and execute any action solely through the bank’s established approval workflow.'
  }
];

export const threadlineRoleContributions = [
  {
    area: 'Problem Framing & Domain Research',
    detail:
      'Analysed Nigerian banking fraud workflows, CBN industry data, and fragmented investigation bottlenecks to anchor the product on multi-account fund-flow tracing rather than generic alert dashboards.'
  },
  {
    area: 'Requirements & Product Specifications',
    detail:
      'Authored and iteratively refined the PRD (v2.2), user workflows, scope boundaries, non-goals, and acceptance criteria guiding active engineering work across the 6-developer team.'
  },
  {
    area: 'Business Analysis & Data / System Alignment',
    detail:
      'Collaborated with developers on entity modelling (internal accounts vs external counterparties), source-alert provenance, bounded graph constraints, database schema alignment, and API contract readiness.'
  },
  {
    area: 'Discovery & Early Validation',
    detail:
      'Synthesised insights from risk, fraud, and cybersecurity specialist interviews, structured discovery interview guides, and supported early validation conversations with banking prospects.'
  },
  {
    area: 'Commercial Framing, Metrics & Governance',
    detail:
      'Defined the 4-stage enterprise GTM path, bank stakeholder map, evaluation metrics, illustrative ROI framework, human-in-the-loop risk boundaries, and 12-week proof & validation plan.'
  },
  {
    area: 'Ongoing Cross-Functional Delivery',
    detail:
      'Working continuously with Team Dark Matrix’s six developers to prioritise MVP build milestones, resolve requirement ambiguities, review progress against product intent, and prepare for demonstration and pilot readiness.'
  }
];

export const threadlineStatusBoard = {
  completed: [
    'Problem definition & Nigerian commercial banking market framing',
    'Discovery interviews with risk, fraud & cybersecurity specialists',
    'Product Requirements Document (PRD v2.2) & explicit non-goals',
    'GTM & brand strategy, stakeholder map & commercial model framing',
    'Core architectural specs (Backend Tech Spec, DB Schema & API Contracts)',
    'Pitch deck, evaluation metric framework & 12-week validation plan'
  ],
  inProgress: [
    'Synthetic Nigerian banking dataset generator (5.0m txns / 200k accounts)',
    'Transaction & source-alert ingestion pipeline development',
    'Bounded multi-hop fund-flow & account-relationship analysis',
    'Explainable rule-based alert prioritisation & reason-code engine',
    'Investigation workspace UI, network view & case evidence workflow',
    'Ongoing early bank validation & discovery conversations'
  ],
  planned: [
    'End-to-end evaluation benchmarks across hard-negative lookalike scenarios',
    'Exportable structured investigation reports & evidence packs',
    'Security review, RBAC/MFA hardening & enterprise deployment packaging',
    'Live product demonstrations with bank fraud and technology leaders',
    'Scoped bank pilot agreement & baseline comparison testing'
  ]
};

export const threadlineTwelveWeekPlan: ThreadlineMilestoneBlock[] = [
  {
    window: 'Weeks 1–3',
    focus: 'Test Data & Pipeline',
    deliverables: [
      'Deterministic 5m-transaction synthetic Nigerian dataset with hard-negative lookalikes',
      'Transaction & source-alert ingestion and normalisation pipeline'
    ]
  },
  {
    window: 'Weeks 4–6',
    focus: 'Ranked Alerts & Network View',
    deliverables: [
      'Explainable rule-based prioritisation with human-readable reason codes',
      'Bounded multi-hop fund-flow reconstruction & interactive account-relationship view'
    ]
  },
  {
    window: 'Weeks 7–9',
    focus: 'Case Screen & Report Export',
    deliverables: [
      'Related-alert consolidation into structured investigation cases',
      'Evidence packaging, analyst notes, and reviewable report export'
    ]
  },
  {
    window: 'Weeks 10–12',
    focus: 'Results, Security & Pilot Plan',
    deliverables: [
      'Synthetic benchmark evaluation across precision, recall & consolidation metrics',
      'Security & legal readiness review and formal bank pilot execution plan'
    ]
  }
];
