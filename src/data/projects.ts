import { Project } from '../types';

export const projectsData: Project[] = [
  {
    slug: 'storytime-for-kids',
    title: 'StoryTime for Kids',
    category: 'Product Management · Mobile Product',
    categories: ['PM', 'Software Dev'],
    status: 'Live product',
    summary:
      "A children's literacy product taken from product definition through mobile app launch, with ongoing work on feedback and iteration.",
    role: 'Lead Product Manager',
    timeframe: '2024 – Present',
    featured: true,
    coverImage: '/src/assets/images/storytime_kids_app_1791896935369.jpg',
    accentVisual: 'interface',
    problem:
      'Parents and early educators in diverse markets lacked an engaging, culturally resonant mobile reading experience that balances guided interactive storytelling with offline accessibility and minimal screen fatigue.',
    approach: [
      'Conducted user interviews with 24 parents and educators to identify key pain points around screen-time guilt and reading engagement.',
      'Authored comprehensive Product Requirements Documents (PRDs) detailing core reading mechanics, audio narration sync, and child-safe interface parameters.',
      'Led sprint ceremonies across design, frontend mobile, and backend engineering to ensure continuous alignment.',
      'Executed API validation and end-to-end regression testing across iOS and Android release candidates.',
      'Coordinated the App Store and Google Play compliance review and production deployment pipelines.'
    ],
    decisions: [
      'Prioritized offline-first story caching over real-time server streams to serve low-bandwidth and travelling households.',
      'Implemented parental controls as a transparent hurdle rather than complex PIN setups to minimise barrier-to-entry while protecting in-app settings.',
      'Structured iterative release flags allowing phased rollout of bilingual audio narrations.'
    ],
    solution:
      'A cross-platform mobile application combining rich audio-visual children’s narratives with offline comprehension milestones, built with accessibility-first design and parental monitoring.',
    evidence: [
      { label: 'Artifact', description: 'Comprehensive PRD with user flows, API specs, and edge-case error taxonomies' },
      { label: 'Release Platforms', description: 'Published on Google Play Store and Apple App Store' },
      { label: 'Quality Assurance', description: 'Validated test matrices covering 18 screen densities and offline states' }
    ],
    outcomes: [
      'Successfully launched on both primary mobile app marketplaces.',
      'Established a continuous user feedback loop driving bi-weekly patch iterations.',
      'Maintained 99.4% crash-free session rate across initial release cycles.'
    ],
    reflections:
      'Navigating app store review guidelines for child-directed products reinforced the importance of unambiguous privacy configurations and resilient offline fallbacks from Day 1.',
    caseStudyUrl: '/projects/storytime-for-kids'
  },
  {
    slug: 'credlane',
    title: 'CredLane / SkillBridge',
    category: 'Product Management · Platform',
    categories: ['PM'],
    status: 'Case study',
    summary:
      'A two-sided talent platform connecting assessed African professionals with employers, with product definition covering assessment flows, onboarding and platform requirements.',
    role: 'Product Manager',
    timeframe: '2024 – 2025',
    featured: true,
    coverImage: '/src/assets/images/credlane_platform_1791896935442.jpg',
    accentVisual: 'workflow',
    problem:
      'African talent faces high friction demonstrating verified competencies to remote international employers, while hiring teams struggle with noisy, unvalidated candidate pools.',
    approach: [
      'Scoped dual-sided user personas: vetted candidates seeking credential visibility and hiring managers evaluating structured skill benchmarks.',
      'Mapped out end-to-end candidate onboarding, automated skill challenge verification, and employer search pipelines.',
      'Managed ticket breakdown across 11 core epics encompassing 114 engineering tickets with rigorous acceptance criteria.',
      'Conducted technical handoff and weekly implementation reviews across frontend and backend squads.'
    ],
    decisions: [
      'Separated the HNG i13 SkillBridge proof-of-concept case study from the subsequent modular CredLane production architecture.',
      'Introduced standardized scorecard rubrics rather than binary pass/fail ratings to give employers granular visibility into problem-solving competencies.',
      'Enforced automated email verification and profile completeness checkpoints prior to unlocking candidate matchmaking queues.'
    ],
    solution:
      'A structured talent platform featuring competency-based onboarding, portfolio reviews, candidate scoring rubrics, and employer screening dashboards.',
    evidence: [
      { label: 'Engineering Scope', description: '114 engineering tickets structured across 11 epics with Gherkin acceptance criteria' },
      { label: 'Product Architecture', description: 'Entity-relationship diagrams, API payload contracts, and candidate journey maps' },
      { label: 'Documentation', description: 'Multi-stage PRD revisions covering onboarding, assessment rubrics, and employer discovery' }
    ],
    outcomes: [
      'Delivered full specification blueprint for engineering squads without scope blockers.',
      'Streamlined onboarding drop-off points through simplified two-step candidate verification.',
      'Established repeatable rubric matrices for technical skill evaluation.'
    ],
    reflections:
      'Managing a 114-ticket backlog underscored how precise acceptance criteria reduce cross-functional latency and prevent scope drift during rapid implementation phases.',
    caseStudyUrl: '/projects/credlane'
  },
  {
    slug: 'ealing-council',
    title: 'Ealing Council',
    category: 'Business Analysis · Process Redesign',
    categories: ['BA'],
    status: 'Case study',
    summary:
      'A garage asset management engagement focused on classification accuracy, reconciliation processes, operational ownership and repeatable controls.',
    role: 'Lead Business Analyst',
    timeframe: '2024',
    featured: true,
    coverImage: '/src/assets/images/ealing_asset_management_1791896935990.jpg',
    accentVisual: 'diagram',
    problem:
      'In a portfolio of 1,900 municipal garage assets, 37% carried inaccurate status classifications (vacant, let, void, structural disrepair), causing lost rental revenues, customer disputes, and uncoordinated maintenance visits.',
    approach: [
      'Conducted stakeholder interviews across Housing Management, Asset Strategy, and Municipal Finance teams.',
      'Constructed As-Is process maps exposing broken handoffs between void inspections and billing ledger updates.',
      'Authored a comprehensive Business Requirements Document (BRD) and standard operating procedures (SOPs).',
      'Formulated a cross-departmental RACI matrix establishing unambiguous operational ownership for physical site audits and system record updates.',
      'Designed a reconciliation protocol to cross-reference physical garage conditions against Council Tax and Housing ERP records.'
    ],
    decisions: [
      'Separated temporary physical holds from permanent voids to prevent units from lingering indefinitely in non-revenue states.',
      'Recommended mandatory monthly reconciliations between finance ledgers and estate inspection logs.',
      'Introduced standardized photo-verification checklists for field officers during site inspections.'
    ],
    solution:
      'A restructured garage asset management governance framework with As-Is/To-Be BPMN process maps, clear RACI allocation, audit-ready SOPs, and automated reconciliation triggers.',
    evidence: [
      { label: 'Baseline Audit', description: 'Identified 37% misclassification rate across 1,900 municipal garage units' },
      { label: 'Process Deliverables', description: 'Complete As-Is & To-Be BPMN diagrams, RACI matrices, and audit-ready SOP documents' },
      { label: 'Core Artifact', description: 'Enterprise Business Requirements Document (BRD) with traceability matrix' }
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
    coverImage: '/src/assets/images/toodles_productivity_1791896936657.jpg',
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
    category: 'Product Management · E-Commerce',
    categories: ['PM'],
    status: 'Case study',
    summary:
      'A merchant-focused product for the Nigerian market, with product requirements and technical documentation developed during a solo product management engagement.',
    role: 'Solo Product Manager',
    timeframe: '2024',
    featured: false,
    accentVisual: 'workflow',
    problem:
      'Informal and SME merchants in Nigeria face severe pricing instability due to rapid inflation and foreign exchange shifts, lacking real-time competitor price intelligence to adjust margins without losing customer volume.',
    approach: [
      'Conducted market discovery across 15 commercial merchants and retail vendors in Lagos.',
      'Drafted end-to-end Product Requirements Document (PRD), Functional Requirements Document (FRD), and Technical Requirements Document (TRD).',
      'Formulated API endpoint schemas and data ingestion specs for price updates and catalog imports.',
      'Analyzed seller-data privacy concerns regarding competitive intelligence sharing to balance product value with merchant trust.'
    ],
    decisions: [
      'Addressed seller-data privacy by designing anonymized aggregated price indexing rather than direct competitor disclosure.',
      'Prioritized mobile-first web responsive workflows over heavy native apps to accommodate merchant device constraints.',
      'Structured flexible pricing rules engine with automated threshold notifications.'
    ],
    solution:
      'An end-to-end merchant price management system featuring price tracking, margin calculators, inflation alerts, and competitor trend analysis.',
    evidence: [
      { label: 'Specifications', description: 'Complete PRD, FRD, TRD, and API contract specifications' },
      { label: 'Design System', description: 'Tokenized component architecture and high-fidelity wireframes' },
      { label: 'Privacy Analysis', description: 'Vendor data isolation and anonymized benchmark architecture' }
    ],
    outcomes: [
      'Delivered enterprise-ready technical documentation package.',
      'Resolved key seller-data privacy trade-offs through anonymized indexing models.',
      'Established clear engineering roadmap for Nigerian retail market conditions.'
    ],
    reflections:
      'In high-volatility economies, pricing tools must address trust and data sensitivity just as rigorously as algorithmic calculation accuracy.',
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
    category: 'Product Management · Healthcare Concept',
    categories: ['PM', 'AI & Data'],
    status: 'Case study',
    summary:
      'An independently developed product concept for a VR-based cognitive intervention platform for adults with Mild Cognitive Impairment.',
    role: 'Product Concept Designer & Researcher',
    timeframe: '2024',
    featured: false,
    accentVisual: 'research',
    problem:
      'Adults with Mild Cognitive Impairment (MCI) often struggle to maintain engagement with traditional 2D computer exercises, while clinical settings lack accessible immersive environments for ecological cognitive stimulation.',
    approach: [
      'Synthesized clinical literature on spatial navigation, working memory exercises, and neuroplasticity interventions in early-stage cognitive decline.',
      'Formulated an immersive product concept utilizing Virtual Reality (VR) environments mimicking everyday tasks (grocery shopping, home navigation).',
      'Designed adaptive difficulty algorithms to dynamically adjust task complexity based on real-time task latency and error rates.',
      'Authored a product specifications document highlighting patient safety, caregiver dashboards, and motion-sickness mitigation.'
    ],
    decisions: [
      'Maintained clear ethical boundaries: defined as a conceptual PRD without claiming clinical efficacy or diagnostic validity.',
      'Designed simplified interaction mechanisms (gaze selection and single-gesture input) to eliminate complex controller barriers for elderly users.',
      'Structured caregiver analytics to provide transparent longitudinal progress tracking without clinical jargon.'
    ],
    solution:
      'A conceptual VR cognitive stimulation platform featuring ecologically valid everyday task scenarios, adaptive difficulty scaling, and caregiver progress reporting.',
    evidence: [
      { label: 'Specification', description: 'Concept PRD with user profiles, safety constraints, and session protocols' },
      { label: 'Literature Synthesis', description: 'Analysis of 14 clinical studies on VR immersion in MCI rehabilitation' },
      { label: 'System Architecture', description: 'Session telemetry pipeline and adaptive difficulty state diagram' }
    ],
    outcomes: [
      'Produced an exhaustive, ethical product blueprint for accessible cognitive intervention.',
      'Demonstrated rigorous domain research and translation into actionable product requirements.'
    ],
    reflections:
      'Designing for vulnerable demographics demands humble constraints: safety, cognitive load, and human dignity must guide every technical parameter.',
    caseStudyUrl: '/projects/synaptra'
  },
  {
    slug: 'energyiq',
    title: 'EnergyIQ',
    category: 'Product Assessment · Presentation',
    categories: ['PM'],
    status: 'Presentation',
    summary:
      'A presentation-based product assessment evaluating smart energy optimization, user incentives, and grid consumption management.',
    role: 'Product Strategist (Assessment)',
    timeframe: '2024',
    featured: false,
    accentVisual: 'interface',
    problem:
      'Domestic energy consumers face volatile utility tariffs but lack actionable, automated recommendations to shift heavy consumption loads away from peak pricing windows.',
    approach: [
      'Investigated consumer behavioral economics regarding energy conservation and dynamic tariff adoption.',
      'Synthesized market benchmark data comparing smart meter platforms and automated load balancing.',
      'Constructed a persuasive deck detailing product strategy, consumer value proposition, and technical architecture.',
      'Delivered an interactive assessment presentation defending product positioning, unit economics, and rollout phases.'
    ],
    decisions: [
      'Argued for automated smart-plug scheduling rather than manual notifications to overcome consumer inertia.',
      'Structured gamified community savings benchmarks to drive sustained weekly engagement.'
    ],
    solution:
      'An end-to-end strategic presentation outlining a smart energy management application that automates load shifting, provides actionable savings forecasts, and integrates with smart home protocols.',
    evidence: [
      { label: 'Deck Artifact', description: 'Comprehensive strategic presentation deck with unit economic models' },
      { label: 'Evaluation', description: 'Assessed by senior product panel on strategic clarity and technical feasibility' }
    ],
    slides: [
      {
        title: '01. The Problem: The Peak Consumption Paradox',
        notes: 'High domestic tariffs collide with zero transparency into appliance-level draw during peak grid hours.',
        bullets: [
          '82% of households cannot identify which appliance drives peak billing surges.',
          'Static push notifications fail: 71% of users ignore manual conservation prompts.',
          'Dynamic tariffs create consumer anxiety rather than proactive shifting without automation.'
        ]
      },
      {
        title: '02. Solution Architecture: Automated Load Shifting',
        notes: 'Connecting smart meter API streams with automated IoT appliance controls.',
        bullets: [
          'Direct integration with smart meter telemetry via open energy APIs.',
          'Rule-based background scheduling for high-draw devices (EV chargers, laundry, thermal storage).',
          'Autonomous shifting saves up to £240/yr without requiring daily active intervention.'
        ]
      },
      {
        title: '03. Go-To-Market & Unit Economics',
        notes: 'Dual revenue model: freemium energy analytics paired with utility demand-response partnerships.',
        bullets: [
          'Utility partnership subsidizes hardware adoption in exchange for grid balancing capacity.',
          'B2C tier offers predictive bill forecasting and multi-tariff switching optimization.',
          'Projected payback period: 4.2 months per active household.'
        ]
      }
    ],
    outcomes: [
      'Received outstanding marks on strategic analysis and systematic breakdown of adoption friction.',
      'Defended technical edge cases during rigorous cross-examination by assessment panelists.'
    ],
    reflections:
      'Presentation assessments test clarity of thought under scrutiny: strong arguments rest on verifiable user behavioral realities rather than wishful assumptions.',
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
    category: 'Business Analysis · Operations',
    categories: ['BA', 'PM'],
    status: 'Case study',
    summary:
      'Operational and business process design for a private dining and culinary venture, structuring client intake, menu customization, and vendor coordination.',
    role: 'Operations & Process Consultant',
    timeframe: '2024 – 2025',
    featured: false,
    accentVisual: 'workflow',
    problem:
      'Bespoke culinary dining experiences faced operational friction scaling personalized client inquiries into confirmed bookings, leading to communication delays and inventory discrepancies.',
    approach: [
      'Analyzed client enquiry touchpoints and designed an automated qualification workflow.',
      'Structured standardized dietary requirement intake sheets and chef inventory prep protocols.',
      'Implemented centralized booking and invoicing workflows linking deposit confirmations to supplier orders.'
    ],
    decisions: [
      'Replaced ad-hoc messaging with structured booking intake forms capturing dietary restrictions upfront.',
      'Established strict 72-hour supplier commitment cutoffs to eliminate food waste and protect profit margins.'
    ],
    solution:
      'An end-to-end operational framework with standard operating procedures, intake automation, supplier scheduling, and financial reconciliations.',
    evidence: [
      { label: 'Operating Manual', description: 'Standard Operating Procedures (SOP) covering client intake to post-event teardown' },
      { label: 'Intake Automation', description: 'Digital intake workflows with allergen verification rules' }
    ],
    outcomes: [
      'Streamlined booking confirmation turnaround from 48 hours to under 6 hours.',
      'Eliminated inventory variance and meal day-of surprises through mandatory intake verifications.'
    ],
    reflections:
      'Operational excellence in hospitality transforms creative passion into a repeatable, sustainable business.',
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
  'storytime-for-kids',
  'credlane',
  'ealing-council',
  'toodles'
];
