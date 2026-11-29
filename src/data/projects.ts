import { Project } from '../types';
import toodlesCoverImg from '../assets/images/toodles_productivity_1791896936657.jpg';

export const projectsData: Project[] = [
  {
    slug: 'threadline',
    title: 'Threadline',
    category: 'B2B Fraud Investigation & Intelligence Platform',
    categories: ['PM', 'BA', 'AI & Data'],
    status: 'In development',
    showStatusBadge: true,
    showRoleOnCard: true,
    summary:
      'A financial investigation platform in active development for Nigerian commercial banks. Designed to help investigation teams trace multi-account fund flows, identify connected activity and organise evidence for human review.',
    role: 'Product Manager & Business Analyst',
    timeframe: 'Active Development',
    featured: true,
    accentVisual: 'diagram',
    problem:
      'Stolen funds move rapidly across multiple accounts in Nigerian banking fraud schemes, making isolated single-transaction alerts hard to interpret while forcing investigators to reconstruct fund trails manually across fragmented systems.',
    approach: [
      'Collaborating within Team Dark Matrix (six developers and one Product Manager) to define, specify, validate, and actively build Threadline as a complementary post-alert investigation layer.',
      'Authored the Product Requirements Document (PRD v2.2), scope boundaries, non-goals, and human-in-the-loop governance rules ensuring analysts retain full control over decisions and enforcement.',
      'Conducted discovery synthesis across interviews with a risk analyst, a fraud analyst, and a cybersecurity specialist, alongside early validation engagement with Zenith Bank as a prospect.',
      'Defined synthetic evaluation conditions (5.0m artificial transactions, 200,000 accounts, 60 days, <1% planted fraud, and hard-negative lookalike stress tests) and enterprise architecture boundaries.'
    ],
    decisions: [
      'Complement existing bank fraud-monitoring and AML platforms rather than replacing them.',
      'Prioritise explainable rule-based scoring with human-readable reasons over opaque black-box verdicts for MVP.',
      'Keep human analysts firmly in control—Threadline never freezes accounts, blocks transfers, determines guilt, or auto-submits STRs.',
      'Design early for dedicated bank-controlled deployment, bank data ownership, RBAC/MFA, encryption, and tamper-evident audit trails.'
    ],
    solution:
      'A Spot → Connect → Explain investigation workspace combining bounded multi-hop fund-flow reconstruction, account-relationship views, explainable alert prioritisation, and structured evidence packaging.',
    evidence: [
      {
        label: 'Pitch Deck & Specs',
        description: '11-slide pitch deck, PRD v2.2, Market Research, GTM Strategy, Backend Tech Spec, DB Schema & API Contracts'
      }
    ],
    outcomes: [
      'Completed problem definition, specialist discovery synthesis, PRD v2.2, GTM framing, and core architectural specifications.',
      'Actively developing the synthetic 5m-transaction generator, ingestion pipeline, bounded fund-flow analysis, explainable scoring engine, and investigation workspace.'
    ],
    reflections:
      'In regulated commercial banking, credibility comes from precision and restraint: modelling external counterparty limits honestly, proving explainable rules on hard-negative lookalikes, and keeping human governance non-negotiable.',
    caseStudyUrl: '/projects/threadline'
  },
  {
    slug: 'acadhub',
    title: 'AcadHub',
    category: 'Independent Product · End-to-End Ownership',
    categories: ['PM', 'Software Dev', 'AI & Data'],
    status: 'In progress',
    showStatusBadge: true,
    showRoleOnCard: true,
    summary:
      'A full-stack academic learning platform structured around university course delivery, course materials and student learning workflows.',
    role: 'Founder, Product Manager & Full-Stack Developer',
    timeframe: '2026 – Present',
    featured: true,
    accentVisual: 'architecture',
    problem:
      'University students rely on fragmented WhatsApp groups, personal folders, and informal sharing networks to locate past questions and study resources, losing preparation time to searching rather than structured course-aligned revision.',
    approach: [
      'Conceived and defined AcadHub end to end around actual university academic structures, targeting Lagos State University (LASU) Computer Science across 100L–500L full-time and part-time programmes.',
      'Architected a six-module platform spanning Course Library, AI-Assisted Learning, Examination Preparation, Study Tools, Opt-In Study Matching, and Academic Administration & Analytics.',
      'Defined eight explicit product trade-offs including single-department launch focus, separate full-time/part-time structures with course equivalence links, centrally curated launch content, and private-first AI verification.',
      'Designed the full-stack technical architecture combining a React/TypeScript/Vite PWA frontend, Supabase/PostgreSQL backend with RBAC and Edge Functions, provider-abstracted Gemini AI integration, and phased Paystack billing.'
    ],
    decisions: [
      'Launch exclusively with LASU Computer Science to validate depth before scaling across departments.',
      'Separate full-time and part-time academic structures with explicit course-equivalence linking.',
      'Centrally curate initial resources without launch-day student uploads to preserve content quality.',
      'Keep AI-generated notes and quizzes private by default until validated.'
    ],
    solution:
      'A modular, course-centred full-stack academic platform bringing structured course libraries, AI-assisted study workflows, exam preparation, study tools, and opt-in peer matching into one environment.',
    evidence: [
      {
        label: 'Scope & Blueprint',
        description: 'End-to-end product strategy, 6-module architecture, 8 core product decisions, and full-stack system design (LASU CS)'
      }
    ],
    outcomes: [
      'Completed problem definition, initial market selection, 6-module product architecture, and major product decisions.',
      'Currently refining product requirements, technical architecture, and implementation plan ahead of full-stack development and controlled LASU CS beta.'
    ],
    reflections:
      'Owning both product strategy and full-stack system design enforces honesty between product ambition and engineering reality—every academic structure decision directly shapes the database schema, onboarding flow, and offline strategy.',
    caseStudyUrl: '/projects/acadhub'
  },
  {
    slug: 'skillsift',
    title: 'SkillSift',
    category: 'Talent Technology · Assessment & Discovery',
    categories: ['PM'],
    status: 'Case study',
    summary:
      'A talent platform for early-career African professionals, bringing together candidate and employer onboarding, structured assessments, AI-assisted scoring and talent discovery.',
    role: 'Product Lead / Technical Product Manager',
    timeframe: 'March 2026 – Present',
    featured: true,
    coverImage: '/assets/aistudio/image_2c8745a6.png',
    accentVisual: 'workflow',
    liveUrl: 'https://skillsift.online',
    problem:
      'African early-career talent faces steep friction demonstrating verified competencies to remote employers, while hiring teams sift through noisy, unvetted candidate pools without reliable technical benchmarks.',
    approach: [
      'Authored and maintained MVP PRD, FRD, and TRD (latest recorded PRD v1.1), defining end-to-end specifications for Authentication, Talent Onboarding, Employer Onboarding, and the Talent Dashboard.',
      'Maintained and reviewed a versioned entity-relationship schema, bridging user flows, Figma designs, relational database models, and backend dependencies.',
      'Specified authentication and session-management requirements involving PostgreSQL, TypeORM, Argon2 password hashing with unique salts, JWT with refresh-token rotation, httpOnly cookies, CORS, Google/LinkedIn OAuth, and Resend email delivery.',
      'Designed the three-stage assessment journey: (1) Get to Know Me, (2) Skill Evaluation, and (3) Timed Main Assessment with automated proctoring rules (tab switching, copy-paste, and focus-loss violation thresholds triggering auto-submission).',
      'Converted product requirements into screen-specific tickets across design, frontend, and backend, coordinating implementation with a 7-developer frontend squad and cross-functional teams in ClickUp.',
      'Embedded QA into build milestones, testing staging builds across talent and employer journeys, identifying and documenting discrepancies against Figma and specifications.',
      'Diagnosed and resolved a scoring engine miscalibration during QA, restoring accurate composite scores, employability tier calculations, and the 14-day retake gate.',
      'Conducted structured competitive teardowns of Haystack across talent/employer journeys (trust signals vs. fit signals) and prepared go-to-market materials including target employer lists.'
    ],
    decisions: [
      'Consolidated iterative product discovery directly into the unified, production-bound SkillSift architecture.',
      'Enforced strict proctoring violation gates with automatic submission after maximum violations to preserve assessment integrity.',
      'Specified role-specific login routing ensuring candidate tracks dynamically follow the initial landing page CTA.',
      'Tied candidate visibility in employer discovery dashboards directly to composite score thresholds and verified employability tiers.'
    ],
    solution:
      'A verified talent pipeline platform featuring multi-stage technical assessments, proctored testing controls, calibrated scoring rubrics, role-specific onboarding, and recruiter talent discovery dashboards.',
    evidence: [
      { label: 'Technical Specs', description: 'PRD v1.1, FRD, TRD, and Entity-Relationship Schema with TypeORM/PostgreSQL definitions' },
      { label: 'Engineering Tickets', description: '114+ structured tickets across ClickUp with Gherkin acceptance criteria across 7 frontend devs' },
      { label: 'QA & Scoring Fix', description: 'Diagnosed and verified resolution of assessment-scoring engine miscalibration in staging' }
    ],
    outcomes: [
      'Delivered full specification and schema blueprint with source-of-truth discipline, eliminating specification drift.',
      'Fixed scoring calibration issue ahead of final launch preparation.',
      'Created structured go-to-market strategy including 20 target employers and warm-introduction mapping.'
    ],
    reflections:
      'Managing versioned schemas alongside 114+ tickets proved that rigorous specification discipline is what prevents scope drift when coordinating multi-developer squads.',
    caseStudyUrl: '/projects/skillsift'
  },
  {
    slug: 'storytime-for-kids',
    title: 'StoryTime for Kids',
    category: 'Consumer Technology · Subscription Product',
    categories: ['PM', 'Software Dev'],
    status: 'Live product',
    summary:
      "A children's reading application taken from product definition through iOS and Android launch in six months. The product combines a free reading experience with a recurring subscription library.",
    role: 'Technical Product Manager',
    timeframe: '2024 – October 2026',
    featured: true,
    coverImage: '/assets/aistudio/Frame_30417_02b4b174.png',
    liveUrl: 'https://storytimeforkids.app',
    accentVisual: 'interface',
    problem:
      'Parents and early educators needed an engaging, culturally resonant mobile reading library for children aged 1–12 with guided audio narration, offline accessibility, and child-safe controls.',
    approach: [
      'Owned cross-functional delivery across a 60+ contributor organisation spanning mobile, frontend, backend, QA, DevOps, data, marketing, and operations.',
      'Defined user flows, MVP scope, product requirements, business rules, and acceptance criteria.',
      'Translated requirements into engineering tickets and collaborated directly with engineers on API contracts and backend readiness.',
      'Conducted design-to-build reviews against Figma, identifying UX gaps and implementation discrepancies.',
      'Coordinated cross-platform QA, regression testing, defect triage, and release validation across iOS and Android.',
      'Introduced Jira to improve delivery visibility, ownership, dependencies, and sprint tracking.',
      'Supported Google Play and Apple App Store submissions, marketing copy, landing-page reviews, and automated feedback pipelines.',
      'Produced a technical SEO audit and implementation guide to support product discoverability.'
    ],
    decisions: [
      'Structured a clear commercial model: a free entry tier with 10 books and one free voice option, with paid subscriptions for the full library and additional voice features.',
      'Prioritized offline-first story caching over continuous server streaming to serve low-bandwidth households.',
      'Enforced strict child-safety boundaries and transparent parental controls to meet Google Play and App Store review requirements.'
    ],
    solution:
      'A cross-platform mobile reading application combining rich children’s narratives, audio narration sync, offline reading milestones, and parental monitoring, built with React Native, Next.js SSR, and Sanity.',
    evidence: [
      { label: 'Artifact', description: 'Comprehensive PRD, user flows, API specs, and technical SEO audit guide' },
      { label: 'Cross-Platform QA', description: 'Regression testing matrices covering iOS and Android builds' },
      { label: 'Release Platforms', description: 'Published on Google Play Store and Apple App Store' }
    ],
    outcomes: [
      'Successfully deployed across both major mobile app marketplaces.',
      'Coordinated delivery across a 60+ person multi-disciplinary team.',
      'Established continuous user feedback loops driving regular patch cycles.'
    ],
    reflections:
      'Navigating app store review guidelines for child-directed products reinforced that privacy configurations, COPPA compliance, and offline fallbacks must be designed into the product from Day 1.',
    caseStudyUrl: '/projects/storytime-for-kids'
  },
  {
    slug: 'ealing-council',
    title: 'UK Council Garage Asset Reconciliation',
    category: 'Business Intelligence · Data Quality & Migration',
    categories: ['BA'],
    status: 'Case study',
    summary:
      'A consulting engagement at Ahonsi & Co involving the analysis and reconciliation of 1,900 municipal garage asset records. The work uncovered a 37% misclassification rate and exposed gaps in historical asset visibility.',
    role: 'Business Analyst / Business Process Analyst',
    timeframe: '2024 – 2025',
    featured: true,
    coverImage: '/assets/aistudio/image__2__85ed51f1.png',
    accentVisual: 'diagram',
    problem:
      'In a municipal portfolio of approximately 1,900 garage assets that lacked reliable visibility for 4 to 5 years, inconsistent records across Housing ERP and Finance ledgers led to lost rental income, tenant disputes, and uncoordinated contractor dispatches.',
    approach: [
      'Analysed stakeholder interviews, inter-departmental meetings, legacy spreadsheets, and operational records across Housing Management, Asset Strategy, and Municipal Finance.',
      'Conducted rigorous spreadsheet-level and SQL-assisted record reconciliation, uncovering and evidencing an exact 37% misclassification rate (vacant, let, void, structural disrepair).',
      'Constructed As-Is process maps exposing broken handoffs between void inspections and billing ledger updates.',
      'Authored an enterprise Business Requirements Document (BRD), field inspection SOPs, and future-state To-Be process maps.',
      'Formulated a cross-departmental RACI governance matrix establishing unambiguous operational ownership for physical site audits and ERP record synchronisations.',
      'Designed a standardised reconciliation protocol and structured Excel database to cross-reference physical garage conditions against Council Tax and Housing ERP records.'
    ],
    decisions: [
      'Separated temporary physical holds from permanent voids to prevent units from lingering indefinitely in non-revenue states.',
      'Instituted mandatory monthly reconciliations between finance ledgers and estate inspection logs.',
      'Introduced standardized photo-verification checklists for field officers during on-site inspections.'
    ],
    solution:
      'A restructured garage asset management governance framework with As-Is/To-Be BPMN process maps, clear RACI allocation, audit-ready SOPs, and automated reconciliation triggers.',
    evidence: [
      { label: 'Baseline Audit', description: 'Investigated 1,900-unit municipal garage portfolio; evidenced 37% misclassification rate' },
      { label: 'Governance Artifacts', description: 'Complete As-Is & To-Be BPMN diagrams, RACI matrices, and audit-ready SOP documents' },
      { label: 'Enterprise BRD', description: 'Business Requirements Document and reconciliation protocol restoring asset visibility after 4–5 years' }
    ],
    outcomes: [
      'Delivered complete operational roadmap eliminating orphaned asset handoffs.',
      'Established repeatable protocol enabling systematic reconciliation of the 1,900-unit portfolio.',
      'Clarified inter-departmental accountability across Finance, Estate Officers, and Maintenance contractors.'
    ],
    reflections:
      'Asset misclassifications rarely stem from software bugs; they arise from missing ownership at the boundaries between departments. The RACI matrix was the catalytic intervention.',
    caseStudyUrl: '/projects/ealing-council'
  },
  {
    slug: 'toodles',
    title: 'Toodles',
    category: 'Software Development · Product Build',
    categories: ['Software Dev', 'PM'],
    status: 'In development',
    summary:
      'A personal productivity application exploring tasks, projects, planning and related workflows through hands-on product development.',
    role: 'Product Designer & Full-Stack Developer',
    timeframe: '2025 – Present',
    featured: true,
    coverImage: toodlesCoverImg,
    accentVisual: 'code',
    problem:
      'Traditional task managers force users into rigid hierarchical lists or over-engineered Kanban boards, creating cognitive friction when transitioning between high-level project goals and daily micro-execution.',
    approach: [
      'Designed an intentional workflow system connecting multi-week milestones to daily deliberate task queues.',
      'Architected a component-based frontend with local state resilience and responsive keyboard navigation.',
      'Implemented progressive disclosure interfaces to keep the view uncluttered during deep focus sessions.',
      'Conducted continuous self-directed UX testing and dogfooding to iterate on task grouping algorithms.'
    ],
    decisions: [
      'Prioritized keyboard-driven interactions (shortcuts for quick capture, status toggling, and reordering) over nested dropdown menus.',
      'Decoupled task execution view from project planning boards to prevent cognitive overwhelm during active work.',
      'Maintained zero-dependency local storage persistence before introducing cloud sync.'
    ],
    solution:
      'A clean, highly intentional web application featuring structured goal-to-task cascades, flexible tags, contextual filters, and distraction-free task execution modes.',
    evidence: [
      { label: 'Implementation', description: 'React, TypeScript, Tailwind CSS, modular component architecture' },
      { label: 'Interactions', description: 'Custom keyboard navigation hooks, optimistic UI state updates' },
      { label: 'Product Specs', description: 'Functional specifications and UI flow wireframes' }
    ],
    outcomes: [
      'Delivered core interactive prototype with sub-50ms interaction response times.',
      'Validated deliberate planning loops across daily task tracking.',
      'Built a robust extensible foundation for future cloud sync features.'
    ],
    reflections:
      'Building the software myself gave me a sharper appreciation for UI state edge cases—such as optimistic concurrency and undo buffers—that inform better technical product requirements.',
    caseStudyUrl: '/projects/toodles'
  },
  {
    slug: 'pricex',
    title: 'PriceX',
    category: 'Product Consulting · Business Analysis · Merchant Commerce',
    categories: ['PM'],
    status: 'Case study',
    summary:
      'A consulting engagement focused on shaping an e-commerce solution around the realities of Nigerian merchants. The work involved examining merchant operations, identifying needs around intermittent connectivity and multi-location inventory, and translating business findings into product workflows, technical specifications and an interactive prototype.',
    role: 'Product & Business Consultant / Technical Product Manager',
    timeframe: 'June – September 2026',
    featured: true,
    accentVisual: 'workflow',
    problem:
      'Informal and offline SME merchants in Nigeria face severe price volatility, erratic power and network connectivity, and cumbersome catalog management. They lacked an inventory and pricing system adapted to local merchant workflows and seller-data protection requirements.',
    approach: [
      'Served as sole Technical Product Manager, owning end-to-end product definition from discovery through to interactive application prototyping.',
      'Personally built a working end-to-end application prototype with AI models to demonstrate real application behaviour.',
      'Walked the client and engineering team through the working prototype to clarify interactive requirements, validate UX behaviour, and align on technical delivery.',
      'Authored the complete product documentation suite: PRD, FRD, TRD, screen-by-screen specifications, design system guidelines, and REST API payload contracts.',
      'Defined business rules and operating workflows for merchant onboarding, storefront operations, catalog management, inventory sync, order processing, and checkout.',
      'Addressed seller-data protection considerations under Nigerian data compliance regulations, designing anonymized competitive pricing indices to protect merchant trust.'
    ],
    decisions: [
      'Built a working end-to-end prototype rather than static wireframes to validate interaction ergonomics and offline state transitions directly with the client and developer.',
      'Designed anonymized aggregated price indexing rather than direct vendor disclosure to protect seller privacy and foster platform trust.',
      'Prioritized offline-resilient, mobile-web responsive workflows over heavy native downloads to match local merchant smartphone and connectivity constraints.'
    ],
    solution:
      'A practical merchant price and inventory management platform featuring interactive prototype validation, comprehensive technical specifications, and offline-adapted workflows for Nigerian commercial retailers.',
    evidence: [
      { label: 'Working Prototype', description: 'Interactive end-to-end application prototype built with AI models' },
      { label: 'Technical Documentation', description: 'Comprehensive PRD, FRD, and TRD with API contracts, design system, and screen specifications' },
      { label: 'Regulatory Analysis', description: 'Data protection and seller privacy frameworks aligned with Nigerian digital commerce realities' }
    ],
    outcomes: [
      'Successfully aligned client and engineering teams around a proven interactive prototype.',
      'Delivered implementation-ready specifications and data contracts ready for engineering build.',
      'Established practical solutions for merchant trust and privacy in high-volatility retail environments.'
    ],
    reflections:
      'Demonstrating product requirements through a working interactive prototype eliminates misinterpretation far faster than written specifications alone.',
    caseStudyUrl: '/projects/pricex'
  },
  {
    slug: 'aether',
    title: 'Aether',
    category: 'Software Development · E-Commerce',
    categories: ['Software Dev'],
    status: 'In development',
    summary:
      'A hands-on e-commerce application built with substantial use of coding tools, including Cline, and a Supabase-backed implementation.',
    role: 'Developer & Architect',
    timeframe: '2025',
    featured: false,
    accentVisual: 'code',
    problem:
      'Exploring modern AI-assisted engineering workflows by building a production-grade e-commerce application with real-time inventory, secure auth, and transactional checkout.',
    approach: [
      'Leveraged Cline and AI-assisted development tools for rapid scaffolding and test generation.',
      'Configured Supabase backend with Row Level Security (RLS) policies, relational tables, and auth triggers.',
      'Implemented responsive React interfaces with cart state management and checkout verification.',
      'Documented the comparative velocity and architectural trade-offs of AI-assisted engineering.'
    ],
    decisions: [
      'Strictly maintained manual architectural oversight and database schema validation despite automated code generation.',
      'Implemented optimistic UI cart updates backed by server reconciliation to ensure seamless user feedback.',
      'Enforced type safety across all database queries and frontend props.'
    ],
    solution:
      'A responsive e-commerce web application with catalog filtering, real-time cart state, Supabase authentication, and order processing.',
    evidence: [
      { label: 'Backend Architecture', description: 'Supabase PostgreSQL database with RLS policies and auth functions' },
      { label: 'Frontend Stack', description: 'React, TypeScript, Tailwind CSS, modular component design' },
      { label: 'Engineering Note', description: 'Detailed synthesis of AI-assisted coding methodologies and oversight controls' }
    ],
    outcomes: [
      'Delivered fully functional e-commerce prototype with live database persistence.',
      'Validated AI-augmented engineering workflows for reducing initial scaffolding time by 60%.',
      'Demonstrated robust security protocols with verified RLS enforcement.'
    ],
    reflections:
      'AI tools accelerate code synthesis, but robust systems require human architectural discipline to audit security boundaries, state mutations, and error handling.',
    caseStudyUrl: '/projects/aether'
  },
  {
    slug: 'oasis',
    title: 'Oasis',
    category: 'Product Management · Systems',
    categories: ['PM'],
    status: 'Case study',
    summary:
      'A holistic product concept and systems architecture designed to streamline multi-stakeholder operations and service coordination.',
    role: 'Product Strategist',
    timeframe: '2024',
    featured: false,
    accentVisual: 'workflow',
    problem:
      'Service platforms frequently encounter fragmented communication and inconsistent state tracking when coordinating distributed service providers and end consumers.',
    approach: [
      'Analyzed end-to-end service lifecycle from request intake to dispatch, verification, and payment settlement.',
      'Defined modular service entities and system event states to maintain data integrity across asynchronous actions.',
      'Designed role-based access flows tailored to operational coordinators, field agents, and end users.'
    ],
    decisions: [
      'Structured event-driven status transitions rather than arbitrary user-updated fields to ensure auditability.',
      'Introduced SLA escalation alerts for neglected requests.'
    ],
    solution:
      'A unified product framework featuring real-time dispatch dashboards, automated status escalations, and structured customer feedback loops.',
    evidence: [
      { label: 'Architecture', description: 'System event flows, state machine specifications, and user journey maps' },
      { label: 'Requirements', description: 'Comprehensive PRD detailing service level objectives and notification rules' }
    ],
    outcomes: [
      'Created a comprehensive operational model reducing ambiguity in asynchronous service fulfilment.',
      'Structured clear functional requirements for engineering handoff.'
    ],
    reflections:
      'System design is about making states explicit. When states are ill-defined, edge cases multiply rapidly.',
    caseStudyUrl: '/projects/oasis'
  },
  {
    slug: 'synaptra',
    title: 'Synaptra',
    category: 'Product Strategy · Proposed Healthcare Technology',
    categories: ['PM', 'AI & Data'],
    status: 'In development',
    summary:
      'An early-stage proposed product concept for clinician-supported, personalised VR cognitive training for adults with mild cognitive impairment (MCI).',
    role: 'Product Concept Designer & Strategist',
    timeframe: '2025 – Present',
    featured: false,
    accentVisual: 'research',
    problem:
      'Adults with mild cognitive impairment (MCI) or subjective cognitive decline often struggle to sustain engagement with conventional 2D screen exercises, while clinicians lack accessible tools to monitor longitudinal cognitive trends using real-time behavioural signals.',
    approach: [
      'Authored the initial concept PRD and investor pitch deck defining the product scope and clinical safety boundaries.',
      'Conceptualised the Digital Neuro Fingerprint derived from behavioural signals: eye movement, hand dynamics, response latency, and error patterns.',
      'Specified an adaptive 12-week cognitive training curriculum spanning episodic memory, executive function, processing speed, and visuospatial tasks.',
      'Designed clinician portal workflows, including longitudinal tracking dashboards, simulator-sickness checks, automated pause controls, and clinician alert triggers.',
      'Proposed a multi-tier technical architecture integrating Unity, Meta XR APIs, a Next.js clinician dashboard, PostgreSQL, and Python-based AI analytical services.',
      'Designed automated 6-week and 12-week progress reporting for clinicians and caregivers.'
    ],
    decisions: [
      'Maintained strict medical and ethical boundaries: explicitly framed as an early-stage product concept without making medical efficacy or diagnostic claims.',
      'Selected Meta Quest 3 as the proposed default hardware reference to balance ecological immersion with consumer accessibility.',
      'Prioritised safety fail-safes (simulator-sickness detection and mandatory pause controls) as primary functional requirements.'
    ],
    solution:
      'A structured product blueprint and technical specifications for an adaptive mixed-reality cognitive training platform paired with a clinician monitoring portal.',
    evidence: [
      { label: 'Concept PRD', description: 'Product Requirements Document covering safety boundaries, telemetry, and 12-week protocols' },
      { label: 'Pitch Deck', description: 'Investor narrative detailing clinical problem, proposed architecture, and go-to-market milestones' },
      { label: 'System Architecture', description: 'Proposed telemetry ingestion pipeline connecting Meta XR APIs to PostgreSQL and Next.js portal' }
    ],
    outcomes: [
      'Delivered a comprehensive conceptual blueprint and investor-ready product narrative.',
      'Structured technical feasibility roadmap accounting for mixed-reality hardware and clinical monitoring requirements.'
    ],
    reflections:
      'Designing products for vulnerable demographics requires absolute discipline regarding claims: patient safety, ethical boundaries, and technical humility must lead product definition.',
    caseStudyUrl: '/projects/synaptra'
  },
  {
    slug: 'energyiq',
    title: 'EnergyIQ',
    category: 'Technical Product Management · CleanTech',
    categories: ['PM'],
    status: 'In development',
    summary:
      'A solar energy monitoring platform for Nigerian SMEs, pivoted from pure software to a hybrid hardware-and-software architecture following hands-on field research.',
    role: 'Technical Product Manager',
    timeframe: '2025 – 2026',
    featured: false,
    accentVisual: 'interface',
    problem:
      'Nigerian small-and-medium businesses operating on solar installations struggle to understand power generation, battery health, and estimated naira savings, leading to unpredicted downtime and poor energy budgeting.',
    approach: [
      'Conducted field discovery interviews with 11 commercial users across active solar installations in Nigeria.',
      'Identified a critical compatibility gap: existing inverters in use lacked standardised cloud APIs, rendering the original pure-software monitoring approach unworkable.',
      'Challenged the initial technical assumptions and proposed an adopted hybrid hardware-and-software telemetry approach.',
      'Authored product requirements covering generation monitoring, battery state-of-charge, estimated naira savings, and real-time WhatsApp anomaly alerts.',
      'Specified requirements for a conversational voice and text assistant delivering updates in both English and Nigerian Pidgin.',
      'Guided the product through functional specification and MVP development (public launch pending).'
    ],
    decisions: [
      'Challenged and revised the technical approach based on user field evidence, saving significant development cycles on an incompatible pure-software build.',
      'Prioritised WhatsApp notifications and Pidgin language support to match the actual daily communications habits of Nigerian SME business owners.',
      'Designed transparent naira cost-savings calculators to translate complex kilowatt-hour metrics into direct business value.'
    ],
    solution:
      'A practical solar intelligence experience translating complex solar telemetry into real-time naira savings, battery health metrics, and automated alerts.',
    evidence: [
      { label: 'Discovery Research', description: 'Field research synthesis across 11 commercial solar installations identifying hardware compatibility constraints' },
      { label: 'Product Specifications', description: 'MVP PRD covering telemetry ingestion, WhatsApp integration, and Pidgin conversational assistant' },
      { label: 'Architecture Pivot', description: 'Defended and documented adoption of hybrid hardware-software architecture' }
    ],
    outcomes: [
      'Successfully advanced product through MVP development phases.',
      'De-risked technical approach by aligning monitoring architecture with actual hardware realities in the Nigerian market.'
    ],
    reflections:
      'The most valuable product decision is often challenging an assumption before building it: discovery research revealed hardware constraints that saved months of misdirected engineering.',
    caseStudyUrl: '/projects/energyiq'
  },
  {
    slug: 'swoop',
    title: 'Swoop',
    category: 'Product Assessment · Presentation',
    categories: ['PM'],
    status: 'Presentation',
    summary:
      'A presentation-based product strategy assessment dissecting micro-mobility logistics, user onboarding, and fleet distribution optimization.',
    role: 'Product Strategist (Assessment)',
    timeframe: '2024',
    featured: false,
    accentVisual: 'interface',
    problem:
      'Micro-mobility operators face severe unit economic pressure due to battery rebalancing overhead, geofence parking violations, and seasonal ridership volatility.',
    approach: [
      'Conducted unit economic teardown of e-scooter and e-bike operations in dense metropolitan corridors.',
      'Mapped rider acquisition funnels to isolate drop-off points during identity and payment verification.',
      'Formulated gamified user rebalancing incentives to crowd-source fleet distribution and reduce van rebalancing costs.',
      'Presented findings and strategic roadmap in a formal assessment defense.'
    ],
    decisions: [
      'Recommended dynamic rider bounties (in-app credits for parking in designated undersupplied hubs) over costly centralized van fleets.',
      'Proposed streamlined two-tap unlock for verified commuter passes.'
    ],
    solution:
      'A strategic roadmap deck addressing operational fleet balancing, seamless commuter subscriptions, and municipal regulatory compliance.',
    evidence: [
      { label: 'Artifact', description: 'Structured slide deck with unit economics teardown and rider lifecycle maps' },
      { label: 'Assessment Outcome', description: 'Defended before assessment panel with high ratings on analytical rigor' }
    ],
    slides: [
      {
        title: '01. Operational Bottleneck: Fleet Rebalancing Costs',
        notes: 'Centralized van rebalancing accounts for over 28% of total operational expenditure in micro-mobility.',
        bullets: [
          'Vehicles cluster in downhill/downtown zones, leaving residential transit hubs dry by 8 AM.',
          'Nightly van collection burns fuel, requires manual labor, and creates municipal friction.',
          'Battery swapping logistics create hazardous storage bottlenecks.'
        ]
      },
      {
        title: '02. Crowdsourced Rebalancing Mechanism',
        notes: 'Turn everyday riders into passive rebalancing agents through micro-incentives.',
        bullets: [
          'Dynamic credit multiplier for ending trips at identified supply-deficit corrals.',
          'Reduces van deployment needs by up to 34% during morning and evening rush hours.',
          'Eliminates sidewalk clutter through geofenced mandatory photo verification.'
        ]
      },
      {
        title: '03. Regulatory & Municipal Integration',
        notes: 'Aligning operator incentives with city council vision zero and sidewalk accessibility mandates.',
        bullets: [
          'Real-time GBFS/MDS feed sharing with city transit planners.',
          'Automated slow-speed zones in pedestrian corridors via precise GPS/RTK fencing.',
          'Commuter rail ticket integration via unified transit API standards.'
        ]
      }
    ],
    outcomes: [
      'Successfully demonstrated operational feasibility of crowdsourced rebalancing models.',
      'Validated unit economic viability under fluctuating seasonal demand patterns.'
    ],
    reflections:
      'Operational success in physical products relies on aligning customer incentives with the underlying physical logistics of the business.',
    caseStudyUrl: '/projects/swoop'
  },
  {
    slug: 'leasehold-enfranchisement',
    title: 'Leasehold Enfranchisement',
    category: 'Business Analysis · Process Documentation',
    categories: ['BA'],
    status: 'Case study',
    summary:
      'Process documentation for a property law firm managing statutory deadlines and coordination across multiple parties.',
    role: 'Business Process Analyst',
    timeframe: '2024',
    featured: false,
    coverImage: '/assets/aistudio/image__1__7c92bd90.png',
    accentVisual: 'diagram',
    problem:
      'Statutory leasehold enfranchisement procedures involve strict legal deadlines, valuation disputes, and cross-coordination between freeholders, leaseholders, surveyors, and lenders. Missing a statutory notice date can invalidate an entire multi-month claim.',
    approach: [
      'Interviewed property legal fee-earners and paralegals to identify vulnerable deadline handoffs.',
      'Mapped the entire statutory process lifecycle from Section 13 Notice service to Land Registry completion.',
      'Constructed standardized document templates, reminder triggers, and risk escalation frameworks.',
      'Established a clear boundary between process documentation and legal advice.'
    ],
    decisions: [
      'Designed redundant deadline alert milestones (30 days, 14 days, 48 hours) to prevent calendar oversights.',
      'Standardized valuation document intake checklists to verify surveyor reports before initiating court filings.'
    ],
    solution:
      'A structured process architecture including BPMN workflow models, milestone checklists, and template guidelines for leasehold enfranchisement workflows.',
    evidence: [
      { label: 'Process Models', description: 'End-to-end BPMN 2.0 statutory enfranchisement workflow diagrams' },
      { label: 'Documentation', description: 'Standardized milestone trackers and risk escalation SOP manuals' }
    ],
    outcomes: [
      'Standardized legal casework handoffs, mitigating risk of missed statutory counter-notice deadlines.',
      'Reduced paralegal onboarding time for complex property transactions by 50%.'
    ],
    reflections:
      'In high-stakes legal workflows, process rigor is risk management: clear documentation creates safety nets around human professionals.',
    caseStudyUrl: '/projects/leasehold-enfranchisement'
  },
  {
    slug: 'former-tenant-arrears',
    title: 'Former Tenant Arrears',
    category: 'Business Analysis · Process Redesign',
    categories: ['BA'],
    status: 'Case study',
    summary:
      'A social housing process redesign addressing fragmented arrears management across Finance and Housing, with requirements for consistent case identification, escalation and auditability.',
    role: 'Business Systems Analyst',
    timeframe: '2024',
    featured: false,
    accentVisual: 'workflow',
    problem:
      'When social housing tenancies ended with outstanding debts, cases fell into an administrative black hole between Housing Officers (who closed the tenancy) and Corporate Finance (who handled debt recovery), resulting in low recovery and lack of audit trails.',
    approach: [
      'Mapped existing As-Is case progression, revealing uncoordinated handoffs and lost contact data.',
      'Designed a To-Be automated arrears intake and categorization workflow based on debt age and recoverability.',
      'Specified technical integration requirements between Housing ERP systems and debt recovery platforms.',
      'Formulated ethical recovery escalation guidelines adhering to vulnerable debtor protections.'
    ],
    decisions: [
      'Automated debt ledger reconciliation at the moment of tenancy termination rather than at quarter-end.',
      'Established segmented recovery tiers allowing vulnerable tenant write-off reviews before enforcement.'
    ],
    solution:
      'A comprehensive process redesign blueprint with functional specifications, As-Is/To-Be maps, audit checkpoints, and cross-departmental SLAs.',
    evidence: [
      { label: 'Process Diagrams', description: 'Detailed As-Is vs To-Be process models highlighting gap elimination' },
      { label: 'System Specs', description: 'Functional Requirements Document for ERP-to-Finance data synchronization' }
    ],
    outcomes: [
      'Created single source of truth for terminated tenancy arrears tracking.',
      'Provided measurable audit trails required for statutory public finance reporting.'
    ],
    reflections:
      'Inter-departmental silos cost organizations millions in lost efficiency. The solution was aligning incentives and data contracts between two teams.',
    caseStudyUrl: '/projects/former-tenant-arrears'
  },
  {
    slug: 'food-delivery-orchestration',
    title: 'Food Delivery Order Orchestration',
    category: 'Business Analysis · Systems Analysis',
    categories: ['BA'],
    status: 'Case study',
    summary:
      'Systems and process analysis dissecting real-time order intake, merchant confirmation, kitchen timing, and courier dispatch orchestration.',
    role: 'Systems Analyst',
    timeframe: '2024',
    featured: false,
    coverImage: '/assets/aistudio/image__3__bedc568a.png',
    accentVisual: 'workflow',
    problem:
      'Food delivery marketplaces struggle with asynchronous order friction when kitchen prep times diverge from courier arrival times, leading to cold food or frustrated waiting drivers.',
    approach: [
      'Mapped the real-time event sequences across four actors: Customer, Merchant, Dispatcher, and Courier.',
      'Identified critical bottleneck states where lack of prep-time updates caused delivery delays.',
      'Designed an adaptive dispatch trigger algorithm spec that delays courier assignment until food enters final prep stages.'
    ],
    decisions: [
      'Specified dynamic dispatch windows based on historical merchant prep speed and real-time courier traffic.',
      'Created standard fallback policies for rejected orders or absent couriers.'
    ],
    solution:
      'Comprehensive BPMN workflow and event-driven architecture specifications for synchronized multi-party order fulfilment.',
    evidence: [
      { label: 'BPMN Diagram', description: 'End-to-end multi-swimlane choreography diagram for order lifecycle' },
      { label: 'State Machine', description: 'Formal state transition matrix covering 16 order lifecycle states and cancellations' }
    ],
    outcomes: [
      'Delivered robust blueprint for reducing courier idle wait time by up to 22%.',
      'Established clear error-handling taxonomies for payment failure, stockouts, and delivery cancellations.'
    ],
    reflections:
      'Multi-sided real-time systems require precise state machines. Every unhandled state is an angry user or lost revenue.',
    caseStudyUrl: '/projects/food-delivery-orchestration'
  },
  {
    slug: 'table4thirteen',
    title: 'Table4Thirteen',
    category: 'Product & Project Management · Luxury Social Club',
    categories: ['PM', 'BA'],
    status: 'Case study',
    summary:
      'Product and operational project execution from ideation through launch for an invitation-only dining and founder networking club built around a signature 13-seat format.',
    role: 'Product Manager & Project Manager',
    timeframe: 'December 2024 – May 2025',
    featured: false,
    accentVisual: 'workflow',
    problem:
      'Launching an invitation-only luxury dining and networking club across international cities required translating an experiential 13-seat concept (12 invited guests and one symbolic open seat) into reliable operating workflows, bespoke member intake, and cross-border vendor execution.',
    approach: [
      'Translated the luxury dining and networking concept into comprehensive product requirements, website specifications, launch roadmaps, and repeatable operational workflows.',
      'Recruited and managed web developers building the brand website and member intake workflows.',
      'Recruited and coordinated creative contributors, including videographers, photographers, and content creators.',
      'Authored operational playbooks, standard operating procedures (SOPs), tracking systems, and repeatable event execution protocols.',
      'Coordinated multi-city vendor logistics, event staging, creative assets, and stakeholders across Nigeria, London, and Manchester.',
      'Supported business development, research, partnership alignment, pitch decks, and fundraising coordination.'
    ],
    decisions: [
      'Standardised member intake workflows upfront to qualify guests, capture dietary restrictions, and structure booking confirmations.',
      'Established modular operating playbooks allowing repeatable event execution across different cities (Lagos, London, Manchester) with distributed creative and culinary vendors.'
    ],
    solution:
      'An end-to-end product and operational framework integrating member intake, event execution playbooks, international vendor management, and business development tracking.',
    evidence: [
      { label: 'Operational Playbook', description: 'Comprehensive SOPs and tracking systems for event staging, guest curation, and vendor management' },
      { label: 'Product Specifications', description: 'Functional specifications for club web platform and member intake workflows' },
      { label: 'Cross-Border Operations', description: 'Vendor coordination across Nigeria, London, and Manchester' }
    ],
    outcomes: [
      'Coordinated 12 curated dining and networking events across international locations.',
      'Generated more than 180 qualified member leads.',
      'Contributed to a 28% booking rate on curated club events.',
      'Built and coordinated an active network of 15+ vendors and creative professionals.',
      'Supported a £5,000 seed raise for early platform and experience expansion.'
    ],
    reflections:
      'Translating an experience-led business concept into a functioning business requires obsessive operational discipline: SOPs and clear vendor governance transform bespoke moments into repeatable systems.',
    caseStudyUrl: '/projects/table4thirteen'
  },
  {
    slug: 'mottars-faq-discoverability',
    title: 'Mottars FAQ Discoverability',
    category: 'Business Analysis · UX Requirements',
    categories: ['BA'],
    status: 'Case study',
    summary:
      'Requirements analysis and UX process restructuring to improve self-service knowledge base discoverability and reduce repetitive support inquiries.',
    role: 'Business Analyst',
    timeframe: '2024',
    featured: false,
    coverImage: '/assets/aistudio/image_23fd43e8.png',
    accentVisual: 'diagram',
    problem:
      'Customer support was burdened by an overwhelming volume of tier-1 repetitive inquiries because the existing FAQ structure was buried, unstructured, and non-searchable.',
    approach: [
      'Audited 6 months of customer support tickets to categorize the top 15 repeated inquiry topics.',
      'Designed an intuitive category hierarchy and keyword-indexed search interface.',
      'Drafted functional requirements and wireframe specifications for customer self-service workflows.'
    ],
    decisions: [
      'Placed direct contextual search input at the top of the help portal rather than static FAQ lists.',
      'Introduced "Did this answer your question?" feedback loops to flag outdated documentation.'
    ],
    solution:
      'A restructured help center information architecture with functional specifications for searchable topic indexing and support escalation links.',
    evidence: [
      { label: 'Ticket Audit', description: 'Classification of 1,200+ support inquiries into 5 core category domains' },
      { label: 'Requirements Spec', description: 'FRD with acceptance criteria for responsive search and category browsing' }
    ],
    outcomes: [
      'Provided measurable blueprint projected to deflect 35% of routine support inquiries.',
      'Reduced user time-to-answer for common questions through keyword-matched indexing.'
    ],
    reflections:
      'Help systems fail when they are organized by how the company thinks rather than how the user searches.',
    caseStudyUrl: '/projects/mottars-faq-discoverability'
  },
  {
    slug: 'brain-mri-segmentation-research',
    title: 'Brain MRI Segmentation Robustness Research',
    category: 'AI & Data · Academic Research',
    categories: ['AI & Data'],
    status: 'Research',
    summary:
      'Evaluating the Robustness of Automated Brain MRI Segmentation Tools on Heterogeneous Nigerian Clinical Data.',
    role: 'Undergraduate Researcher',
    timeframe: '2025 – Present',
    featured: false,
    accentVisual: 'research',
    problem:
      'State-of-the-art automated neuroimaging segmentation models are predominantly trained and benchmarked on homogeneous, high-field MRI scans from high-income nations. Their clinical utility and segmentation robustness degrade significantly when applied to heterogeneous real-world clinical datasets from Nigerian healthcare facilities featuring varied field strengths, scanner artifacts, and acquisition protocols.',
    approach: [
      'Conducted systematic exploration of open-source automated neuroimaging segmentation tools (FreeSurfer, FastSurfer, nnU-Net).',
      'Investigated heterogeneous clinical MRI scans acquired across Nigerian diagnostic facilities to assess scan variability.',
      'Formulated an evaluation methodology assessing anatomical boundary consistency, tissue contrast sensitivity, and artifact tolerance.',
      'Documented comparative degradation patterns without claiming unverified diagnostic performance or clinical claims.'
    ],
    decisions: [
      'Strictly maintained scientific integrity: identified research as an ongoing robustness investigation without claiming clinical certification or diagnostic accuracy without ground-truth reference standards.',
      'Focused analysis on structural variability and acquisition heterogeneity rather than abstract algorithmic claims.'
    ],
    solution:
      'A rigorous computational evaluation pipeline assessing automated segmentation robustness and failure modes on real-world heterogeneous clinical data.',
    evidence: [
      { label: 'Research Framework', description: 'Methodological protocol detailing evaluation metrics across clinical scan variations' },
      { label: 'Data Assessment', description: 'Characterization of scanner artifacts, field strength variance (0.35T to 1.5T), and noise profiles' },
      { label: 'Status', description: 'Ongoing academic research investigation in Computer Science' }
    ],
    outcomes: [
      'Documented specific edge-case failure modes in skull stripping and gray/white matter boundary estimation.',
      'Established foundational reference criteria for deploying neuroimaging AI in low-resource clinical settings.'
    ],
    reflections:
      'AI tools that work flawlessly on synthetic benchmarks often stumble on real-world infrastructure. True engineering rigor begins where standard assumptions break down.',
    caseStudyUrl: '/projects/brain-mri-segmentation-research'
  },
  {
    slug: 'habit-tracker-pwa',
    title: 'Habit Tracker PWA',
    category: 'Software Development · Web Application',
    categories: ['Software Dev'],
    status: 'Live demo',
    summary:
      'A lightweight Progressive Web Application for tracking daily habits, streaks, and progress metrics with offline-first persistence.',
    role: 'Frontend Engineer',
    timeframe: '2023',
    featured: false,
    accentVisual: 'interface',
    problem:
      'Users need a zero-friction, distraction-free habit log that functions instantly without cellular connection and requires zero sign-up friction.',
    approach: [
      'Engineered an offline-first PWA with Service Worker caching and IndexedDB local storage.',
      'Designed responsive dashboard displays calculating completion streaks and weekly compliance percentages.',
      'Implemented optimistic UI toggling with micro-animations.'
    ],
    decisions: [
      'Prioritized standalone installability on iOS and Android homescreens via standard Web App Manifest.',
      'Maintained zero external backend dependencies for absolute privacy and instantaneous responsiveness.'
    ],
    solution:
      'An installable PWA featuring habit check-ins, historical trend heatmaps, streak calculation, and offline sync.',
    evidence: [
      { label: 'Tech Stack', description: 'HTML5, CSS3, Modern JavaScript, Service Workers, Web Storage API' },
      { label: 'PWA Audit', description: '100% Lighthouse PWA compliance score with full offline serviceability' }
    ],
    outcomes: [
      'Instantaneous app launch times under 200ms.',
      'Seamless habit tracking capability regardless of network status.'
    ],
    reflections:
      'Building offline-first applications forces a developer to respect local device constraints and handle graceful sync transitions.',
    caseStudyUrl: '/projects/habit-tracker-pwa'
  },
  {
    slug: 'invoice-manager',
    title: 'Invoice Manager',
    category: 'Software Development · Web Application',
    categories: ['Software Dev'],
    status: 'Live demo',
    summary:
      'A full-featured invoice management application with client records, status filtering, tax calculations, and printable exports.',
    role: 'Frontend Engineer',
    timeframe: '2023',
    featured: false,
    accentVisual: 'code',
    problem:
      'Freelancers and independent contractors need a straightforward tool to create, track, and manage invoices without paying for bloated accounting SaaS.',
    approach: [
      'Built a state-driven single page application managing invoice items, client data, and payment due dates.',
      'Implemented dynamic tax and discount calculations with real-time totals.',
      'Created print-ready styling for generating clean PDF invoice records directly from the browser.'
    ],
    decisions: [
      'Engineered responsive drawer inputs for seamless invoice line-item editing.',
      'Provided filtered status views: Paid, Pending, Draft, and Overdue.'
    ],
    solution:
      'A robust invoice tracker with itemized line calculations, status badges, local persistence, and print stylesheets.',
    evidence: [
      { label: 'Stack', description: 'React, TypeScript, CSS Grid, LocalStorage state management' },
      { label: 'Functionality', description: 'Itemized totals, currency formatting, status filters, print export' }
    ],
    outcomes: [
      'Delivered fully functional financial administrative tool with sub-100ms state updates.',
      'Provided reusable component architecture for complex tabular data entry.'
    ],
    reflections:
      'Form design with nested arrays of items (like invoice rows) is one of the best exercises for mastering clean, immutable state management.',
    caseStudyUrl: '/projects/invoice-manager'
  },
  {
    slug: 'todo-app',
    title: 'Todo App & Component Suite',
    category: 'Software Development · Component Engineering',
    categories: ['Software Dev'],
    status: 'Live demo',
    summary:
      'An accessible, themeable task management component suite with drag-and-drop reordering, active filters, and keyboard navigation.',
    role: 'Frontend Developer',
    timeframe: '2023',
    featured: false,
    accentVisual: 'code',
    problem:
      'Creating an exemplar task component that strictly complies with WCAG AA accessibility standards, keyboard reordering, and dark/light themes.',
    approach: [
      'Authored modular component architecture using semantic HTML elements.',
      'Built custom focus rings and ARIA live regions for screen-reader status announcements.',
      'Implemented local state persistence and completed/active filtering.'
    ],
    decisions: [
      'Avoided heavy drag-and-drop libraries in favor of lightweight accessible pointer and keyboard event handling.'
    ],
    solution:
      'An accessible task component suite with clean responsive layout, filter tabs, and keyboard shortcuts.',
    evidence: [
      { label: 'Codebase', description: 'Modular React components, CSS Modules, TypeScript interfaces' },
      { label: 'Accessibility', description: 'Screen reader audited with ARIA live announcements' }
    ],
    outcomes: [
      'Engineered reusable component patterns applied across subsequent larger application builds.'
    ],
    reflections:
      'The simple todo app remains the gold standard for testing whether a developer respects accessibility, state purity, and edge cases.',
    caseStudyUrl: '/projects/todo-app'
  },
  {
    slug: 'advice-generator',
    title: 'Advice Generator & Interactive Form',
    category: 'Software Development · Component Engineering',
    categories: ['Software Dev'],
    status: 'Live demo',
    summary:
      'Asynchronous API integration builds demonstrating dynamic data fetching, real-time input masking, and regex credit card validation.',
    role: 'Frontend Developer',
    timeframe: '2023',
    featured: false,
    accentVisual: 'interface',
    problem:
      'Handling asynchronous API errors gracefully and building real-time masked payment form inputs with instant visual card validation.',
    approach: [
      'Constructed robust API fetching utilities with abort controllers, debounce logic, and error boundaries.',
      'Implemented real-time credit card input formatting (Luhn algorithm checking, card brand detection).',
      'Engineered responsive visual card representation that mirrors user input in real-time.'
    ],
    decisions: [
      'Sanitized and formatted user inputs on the fly while preserving raw values for validation.',
      'Added subtle loading states preventing rapid multiple clicks.'
    ],
    solution:
      'Responsive interactive frontend components with real-time formatters, validation states, and asynchronous API integration.',
    evidence: [
      { label: 'Implementation', description: 'Vanilla JS & React implementations with async fetch and regex validation' },
      { label: 'User Experience', description: 'Instant input masking and accessible form validation error messages' }
    ],
    outcomes: [
      'Demonstrated mastery of DOM events, asynchronous operations, and form accessibility.'
    ],
    reflections:
      'Smooth client-side validation gives users confidence and prevents expensive server roundtrips.',
    caseStudyUrl: '/projects/advice-generator'
  }
];

export const featuredProjectSlugs = [
  'threadline',
  'acadhub',
  'skillsift',
  'pricex',
  'storytime-for-kids',
  'ealing-council'
];

