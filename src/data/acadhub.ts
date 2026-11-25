export interface AcadHubModule {
  code: string;
  title: string;
  scopeLabel: string;
  summary: string;
  features: string[];
  guardrailTitle?: string;
  guardrailNote?: string;
}

export interface AcadHubDecision {
  number: string;
  title: string;
  rationale: string;
  implication: string;
}

export interface AcadHubArchitectureLayer {
  id: 'frontend' | 'backend' | 'ai' | 'payments';
  label: string;
  category: string;
  statusTag: string;
  summary: string;
  technologies: string[];
  responsibilities: string[];
  note?: string;
}

export interface AcadHubOwnershipArea {
  number: string;
  area: string;
  items: string[];
}

export interface AcadHubRoadmapStage {
  stage: string;
  title: string;
  state: 'Defined' | 'In Focus' | 'Planned';
  items: string[];
}

export const acadHubIdentity = {
  product: 'AcadHub',
  tagline: 'A course-centred academic learning platform built around how university students actually study.',
  role: 'Founder, Product Manager & Full-Stack Developer',
  projectType: 'Independent Product · End-to-End Product Ownership',
  status: 'IN PROGRESS',
  timeline: '2026 – Present',
  initialMarket: 'Lagos State University (LASU), Computer Science',
  website: 'acadhub.study',
  websiteUrl: 'https://acadhub.study'
};

export const acadHubProblems = [
  {
    title: 'Course-specific discovery friction',
    detail: 'Finding past questions and lecture materials relevant to a specific course code and semester is unnecessarily difficult.'
  },
  {
    title: 'Time lost to searching rather than studying',
    detail: 'Students spend valuable preparation hours chasing files across WhatsApp groups, personal folders, and informal chains instead of revising.'
  },
  {
    title: 'Network-dependent academic access',
    detail: 'Access to useful study materials frequently depends on personal connections rather than structured institutional availability.'
  },
  {
    title: 'Disconnection from real academic programmes',
    detail: 'Generic study tools ignore university level structures, department curricula, and the distinct requirements of full-time versus part-time programmes.'
  },
  {
    title: 'Fragmented study workflows',
    detail: 'Students lack a single central environment that brings together curated course resources, active revision, examination practice, and structured collaboration.'
  }
];

export const acadHubTargetUsers = [
  {
    segment: '100-Level to 500-Level Students',
    description: 'Every academic cohort within Computer Science at Lagos State University, covering foundational first-year courses through final-year electives.'
  },
  {
    segment: 'Full-Time Programme Students',
    description: 'Students following the standard full-time LASU Computer Science curriculum, semester progression, and assessment calendar.'
  },
  {
    segment: 'Part-Time Programme Students',
    description: 'Students enrolled in the part-time track, whose course structures, pacing, and scheduling differ from the full-time programme and require dedicated representation.'
  }
];

export const acadHubModules: AcadHubModule[] = [
  {
    code: 'A',
    title: 'Course Library',
    scopeLabel: 'Core Launch Scope',
    summary:
      'A structured academic resource library organised directly around the university’s actual course hierarchy rather than generic topic folders.',
    features: [
      'Course-based resource organisation mapped to real university course codes',
      'Academic level (100L–500L) and programme (full-time / part-time) categorisation',
      'Past examination questions organised by course and academic session',
      'Lecture materials and relevant course-aligned academic resources',
      'Course-specific resource discovery with controlled in-platform reading',
      'Centralised content management for consistent taxonomy and naming'
    ],
    guardrailTitle: 'Content Curation Decision',
    guardrailNote:
      'Initial resources are curated and uploaded centrally by me. Student uploads are intentionally disabled at launch so the initial library establishes consistent organisation and reliable content quality.'
  },
  {
    code: 'B',
    title: 'AI-Assisted Learning',
    scopeLabel: 'Planned Capability',
    summary:
      'An AI-powered learning workflow designed to help students move beyond passive reading into active comprehension grounded in course materials.',
    features: [
      'AI-generated study notes derived from relevant course materials',
      'AI-generated quizzes for self-checking conceptual understanding',
      'Context-grounded learning assistance anchored to course content',
      'Private generation and personal review workspace for generated assets',
      'Explicit quality controls prior to making any generated resource visible to other students'
    ],
    guardrailTitle: 'Verification Boundary',
    guardrailNote:
      'AI-generated materials are never automatically treated as verified academic content or injected into the shared course library without review.'
  },
  {
    code: 'C',
    title: 'Examination Preparation',
    scopeLabel: 'Planned Capability',
    summary:
      'A dedicated revision and exam-readiness environment built around structured course assessments rather than unstructured reading.',
    features: [
      'Course-specific practice questions aligned to actual exam formats',
      'Focused examination practice mode simulating timed revision',
      'Structured answer assessment to test recall and reasoning',
      'Actionable performance feedback after practice sessions',
      'Clear signals identifying weak topics requiring further revision'
    ]
  },
  {
    code: 'D',
    title: 'Study Tools',
    scopeLabel: 'Planned Capability',
    summary:
      'Lightweight operational study tools engineered to encourage intentional, repeatable, and accountable individual study habits.',
    features: [
      'Built-in study timer structured around focused revision blocks',
      'Study activity tracking tied to courses and revision goals',
      'Credibility-oriented study features encouraging genuine consistency',
      'Support for structured individual study sessions without gamified bloat'
    ]
  },
  {
    code: 'E',
    title: 'Study Matching and Groups',
    scopeLabel: 'Planned Capability',
    summary:
      'An opt-in peer collaboration module enabling students to discover academically compatible study partners and form focused small groups.',
    features: [
      'Voluntary study partner discovery without compulsory social friction',
      'Programme and course compatibility filtering across full-time and part-time tracks',
      'Small, focused study group formation around shared courses',
      'Academic context-aware matching respecting schedule and course differences'
    ],
    guardrailTitle: 'Matching Assumption Guardrail',
    guardrailNote:
      'The matching model never assumes every student shares identical courses or schedules—compatibility is evaluated explicitly from programme and enrolled course context.'
  },
  {
    code: 'F',
    title: 'Academic Administration and Analytics',
    scopeLabel: 'Planned Capability',
    summary:
      'Internal operational tooling for governing academic structures, curating resources, and measuring genuine platform utility.',
    features: [
      'Academic programme, level, and course structure management',
      'Controlled resource uploads, tagging, and library organisation',
      'Content administration and equivalence linking across programmes',
      'User and platform activity monitoring for operational reliability',
      'Product usage insights and analytics to guide post-beta prioritisation'
    ]
  }
];

export const acadHubDecisions: AcadHubDecision[] = [
  {
    number: '01',
    title: 'Starting with one department',
    rationale:
      'Instead of attempting to serve every university student from day one, I deliberately selected LASU Computer Science as the initial launch market.',
    implication:
      'Creates a clearly bounded user population and a manageable academic curriculum structure to validate real student behaviour before expanding.'
  },
  {
    number: '02',
    title: 'Separating full-time and part-time structures',
    rationale:
      'Full-time and part-time Computer Science students do not always share identical course offerings, progression sequences, or schedules.',
    implication:
      'Directly shapes the relational data model, academic onboarding flow, course discovery logic, and explicit course-equivalence linking.'
  },
  {
    number: '03',
    title: 'Centrally curated initial resources',
    rationale:
      'Student uploads are excluded from the initial release to prevent disorganised files, duplicate uploads, and premature moderation overhead.',
    implication:
      'Establishes a dependable, consistently structured resource baseline before introducing user-generated content workflows later.'
  },
  {
    number: '04',
    title: 'Controlled content access',
    rationale:
      'Reading is designed to happen inside the platform with controlled offline access rather than unrestricted raw file downloads.',
    implication:
      'Preserves resource organisation, keeps study tools and AI workflows adjacent to materials, and aligns with a planned 60-day offline access target.'
  },
  {
    number: '05',
    title: 'Opt-in study matching',
    rationale:
      'Not every student wants social features during exam preparation, and forced matching degrades trust and utility.',
    implication:
      'Study matching is strictly voluntary and anchored to explicit programme and course compatibility rather than compulsory onboarding.'
  },
  {
    number: '06',
    title: 'Quality-controlled AI generation',
    rationale:
      'Unverified AI output mixed directly into academic archives undermines student trust and introduces factual risk during exam preparation.',
    implication:
      'AI-generated notes and quizzes default to private user workspaces and require explicit validation before entering any shared library.'
  },
  {
    number: '07',
    title: 'Phased monetisation',
    rationale:
      'The proposed commercial model explores a free entry experience where three major courses remain free, alongside a proposed ₦1,000 per semester premium tier.',
    implication:
      'Explicitly treated as a proposed pricing hypothesis—not validated revenue or an active commercial offering—so student utility is proven first.'
  },
  {
    number: '08',
    title: 'Modular architecture',
    rationale:
      'Expanding to additional departments and universities should not require rewriting the core system, yet the initial release must remain lean.',
    implication:
      'Enforces clean separation across academic structure, content delivery, AI provider abstraction, and billing contracts from the outset.'
  }
];

export const acadHubArchitectureLayers: AcadHubArchitectureLayer[] = [
  {
    id: 'frontend',
    label: 'Frontend & PWA Client',
    category: 'Client Architecture',
    statusTag: 'Target Architecture',
    summary:
      'Responsive single-page Progressive Web Application designed for mobile-first student reading, structured course navigation, and controlled offline study.',
    technologies: ['React', 'TypeScript', 'Vite', 'Progressive Web App (PWA)'],
    responsibilities: [
      'Course-centred student reading interface and structured library navigation',
      'Academic onboarding tailored to full-time and part-time LASU CS tracks',
      'Controlled offline caching and reading experience (60-day offline access target under consideration)',
      'Responsive layouts across smartphones, tablets, and desktop study environments'
    ],
    note: 'A 60-day controlled offline access target is currently under architectural evaluation.'
  },
  {
    id: 'backend',
    label: 'Backend, Data & Access Control',
    category: 'Core Infrastructure',
    statusTag: 'Target Architecture',
    summary:
      'Supabase-backed full-stack foundation enforcing academic relational integrity, role-based access control, secure content delivery, and server-side logic.',
    technologies: [
      'Supabase',
      'PostgreSQL',
      'Authentication',
      'Storage',
      'Edge Functions'
    ],
    responsibilities: [
      'Relational academic data model separating programmes, levels, courses, and explicit course equivalence links',
      'Role-based access control (RBAC) separating student access from administrative content governance',
      'Controlled resource storage and authenticated in-platform reading delivery',
      'Server-side Edge Functions and explicit API contracts protecting sensitive logic and integrations'
    ]
  },
  {
    id: 'ai',
    label: 'AI Learning Services',
    category: 'Server-Side Intelligence',
    statusTag: 'Planned Integration',
    summary:
      'Server-side Gemini integration routed through a dedicated provider abstraction layer to keep prompts, safety boundaries, and vendor choice decoupled.',
    technologies: ['Gemini', 'Server-Side AI Integration', 'Provider Abstraction Layer'],
    responsibilities: [
      'Course-material-grounded study note and practice quiz generation',
      'Provider abstraction avoiding tight application coupling to any single AI vendor',
      'Strict server-side execution keeping credentials and prompt guardrails off the client',
      'Private workspace persistence separating generated drafts from curated academic resources'
    ]
  },
  {
    id: 'payments',
    label: 'Payments Infrastructure',
    category: 'Proposed Commercial Layer',
    statusTag: 'Planned Integration',
    summary:
      'Server-verified Paystack payment orchestration designed to support the proposed phased subscription model without exposing entitlement checks to the client.',
    technologies: ['Paystack', 'Webhook Verification', 'Entitlement Controls'],
    responsibilities: [
      'Semester subscription checkout supporting the proposed free-plus-premium model',
      'Server-side webhook validation updating user entitlement state reliably',
      'Clean separation from core academic access so free-tier courses remain unaffected'
    ],
    note: 'Monetisation remains a proposed phased model rather than an active commercial launch.'
  }
];

export const acadHubEngineeringConsiderations = [
  'Role-based access control (RBAC)',
  'Academic relational data modelling & course equivalence',
  'Explicit API contracts between client & server',
  'Controlled offline reading (60-day target under consideration)',
  'Application security & authenticated content delivery',
  'Data integrity across programme updates',
  'Responsive mobile-first student interfaces',
  'Maintainable modular architecture'
];

export const acadHubOwnershipAreas: AcadHubOwnershipArea[] = [
  {
    number: '01',
    area: 'Product Discovery and Strategy',
    items: [
      'Identifying the underlying academic fragmentation problem',
      'Defining the long-term product vision',
      'Establishing the initial LASU Computer Science target market',
      'Defining the core student value proposition',
      'Making strategic product prioritisation decisions'
    ]
  },
  {
    number: '02',
    area: 'Product Management',
    items: [
      'Requirements gathering and functional definition',
      'Authoring PRDs and functional specifications',
      'Feature prioritisation and MVP scope management',
      'Product architecture and end-to-end user journeys',
      'Roadmap planning and explicit product trade-off decisions'
    ]
  },
  {
    number: '03',
    area: 'UX and Product Design',
    items: [
      'Information architecture around real university courses',
      'Student and administrator user flows',
      'Navigation structure and interaction patterns',
      'End-to-end student reading and study experience',
      'Interface hierarchy and design decisions'
    ]
  },
  {
    number: '04',
    area: 'Technical Architecture',
    items: [
      'Full-stack system architecture definition',
      'Relational database design and academic data modelling',
      'API contract design across frontend and backend',
      'Authentication and role-based authorisation boundaries',
      'Third-party integration strategy and modular application structure'
    ]
  },
  {
    number: '05',
    area: 'Frontend Engineering',
    items: [
      'Responsive React and TypeScript application development',
      'Student-facing library, reading, and study interfaces',
      'Maintainable component architecture',
      'Frontend integration with backend APIs and offline capabilities'
    ]
  },
  {
    number: '06',
    area: 'Backend Engineering',
    items: [
      'PostgreSQL schema implementation and database operations',
      'Server-side application logic via Edge Functions',
      'Authentication, session security, and access control',
      'Content management workflows and API development'
    ]
  },
  {
    number: '07',
    area: 'Integrations',
    items: [
      'Server-side AI service integration with provider abstraction',
      'Paystack payment infrastructure and entitlement handling',
      'Supporting third-party platform services'
    ]
  },
  {
    number: '08',
    area: 'Testing and Quality Assurance',
    items: [
      'Functional testing against product specifications',
      'End-to-end integration testing across modules',
      'Error handling, offline edge-case validation, and reliability checks'
    ]
  },
  {
    number: '09',
    area: 'Launch and Iteration',
    items: [
      'Controlled LASU Computer Science beta preparation',
      'Structured student feedback collection',
      'Product analytics instrumentation and usage review',
      'Iterative improvements and post-beta feature prioritisation'
    ]
  }
];

export const acadHubStatusBoard = {
  defined: [
    'Problem identification',
    'Initial market selection (LASU Computer Science)',
    'Target user definition (100L–500L, Full-Time & Part-Time)',
    'Product vision',
    'Initial product scope',
    'Core product modules (6-module architecture)',
    'Major product decisions & trade-offs'
  ],
  inProgress: [
    'Product requirements refinement',
    'Technical architecture refinement',
    'Development planning'
  ],
  upcoming: [
    'Final database schema',
    'API contracts',
    'Authentication and onboarding implementation',
    'Course library implementation',
    'Frontend and backend development',
    'AI integration',
    'Payment integration',
    'Testing',
    'Controlled beta launch'
  ]
};

export const acadHubRoadmap: AcadHubRoadmapStage[] = [
  {
    stage: 'Stage 01',
    title: 'Product Definition',
    state: 'Defined',
    items: [
      'Problem and market definition',
      'Product scope',
      'Feature architecture',
      'Major product decisions'
    ]
  },
  {
    stage: 'Stage 02',
    title: 'Technical Foundation',
    state: 'In Focus',
    items: [
      'Database architecture',
      'API contracts',
      'Authentication',
      'Academic onboarding',
      'Core application structure'
    ]
  },
  {
    stage: 'Stage 03',
    title: 'Core Product Development',
    state: 'Planned',
    items: [
      'Course library',
      'Resource management',
      'AI-assisted learning',
      'Examination preparation'
    ]
  },
  {
    stage: 'Stage 04',
    title: 'Extended Product Experience',
    state: 'Planned',
    items: [
      'Study tools',
      'Study matching',
      'Administration and analytics',
      'Payments'
    ]
  },
  {
    stage: 'Stage 05',
    title: 'Quality and Beta',
    state: 'Planned',
    items: [
      'Integration testing',
      'Functional validation',
      'Internal testing',
      'Controlled student beta',
      'Feedback and iteration'
    ]
  }
];

export const acadHubValidationMetrics = [
  {
    metric: 'Weekly Active Users',
    focus: 'Baseline rhythm of recurring student return across semester weeks and pre-exam periods.'
  },
  {
    metric: 'First 100 Active Students Engagement',
    focus: 'Depth of interaction within the initial LASU Computer Science cohort rather than vanity sign-ups.'
  },
  {
    metric: 'Course Resource Usage',
    focus: 'Reading sessions and repeat access across centrally curated past questions and lecture materials.'
  },
  {
    metric: 'Resource Discovery & Access',
    focus: 'How quickly students locate materials mapped to their exact level, programme, and course code.'
  },
  {
    metric: 'AI Learning Feature Adoption',
    focus: 'Uptake of private AI-generated study notes and quizzes anchored to course materials.'
  },
  {
    metric: 'Examination Practice Engagement',
    focus: 'Completion rates for practice sessions and follow-up revision in weaker course areas.'
  },
  {
    metric: 'Study Matching Participation',
    focus: 'Voluntary opt-in rate and sustained group activity among academically matched peers.'
  },
  {
    metric: 'Structured User Feedback',
    focus: 'Qualitative student reports on content relevance, friction points, and missing course materials.'
  },
  {
    metric: 'Returning Users & Retention',
    focus: 'Whether students continue relying on AcadHub beyond initial curiosity as exams approach.'
  }
];

export const acadHubBetaQuestions = [
  'Do LASU Computer Science students find the course-centred structure measurably more useful than informal WhatsApp and personal file collections?',
  'Does the centrally curated initial resource library satisfy core exam preparation and course revision needs?',
  'Which modules—Library, AI-Assisted Learning, Exam Prep, Study Tools, or Matching—demonstrate the strongest student pull to justify deeper investment?'
];
