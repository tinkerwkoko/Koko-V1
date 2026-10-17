import { SkillCategory, ToolCategory } from '../types';

export const skillsCategories: SkillCategory[] = [
  {
    id: 'product-management-requirements',
    name: 'Product Management & Requirements Engineering',
    description:
      'Translating ambiguous problem spaces into validated specifications, clear trade-offs, and aligned engineering backlogs.',
    skills: [
      { name: 'Product Discovery & Problem Definition', context: 'StoryTime, PriceX, SkillSift, EnergyIQ' },
      { name: 'MVP Scoping & Roadmap Sequencing', context: 'Identifying leanest testable increments across mobile, web, and SaaS' },
      { name: 'PRD, FRD & TRD Authoring', context: 'Comprehensive specifications with edge-case handling and business rules' },
      { name: 'User Stories & Gherkin Acceptance Criteria', context: 'Deconstructing technical epics into actionable developer tasks' },
      { name: 'User Flows & Screen-Level Specifications', context: 'Connecting interface transitions with backend states' },
      { name: 'Backlog Management & Ticket Breakdown', context: '114+ engineering tickets across 11 epics on ClickUp and Jira' },
      { name: 'Stakeholder & Client Walkthroughs', context: 'Aligning non-technical founders, clients, and technical leads' }
    ]
  },
  {
    id: 'technical-product-work',
    name: 'Technical Systems & Software Development',
    description:
      'Engaging directly with system architectures, database schemas, API contracts, interactive prototypes, and engineering constraints.',
    skills: [
      { name: 'API Contract Definition & Inspection', context: 'REST endpoint schemas, payloads, error codes via Postman and Swagger' },
      { name: 'Database Schema Review & ER Modelling', context: 'Versioned entity-relationship schemas (PostgreSQL / TypeORM / Supabase)' },
      { name: 'Frontend / Backend Dependency Mapping', context: 'Synchronising UI state requirements with database models and APIs' },
      { name: 'Authentication & Session Specifications', context: 'Argon2 hashing, JWT refresh-token rotation, httpOnly cookies, OAuth' },
      { name: 'Technical Feasibility Assessment', context: 'Evaluating hardware/software constraints and trade-offs before build' },
      { name: 'AI-Assisted Interactive Prototyping', context: 'Building working end-to-end prototypes with AI models' },
      { name: 'Design-to-Build Reviews', context: 'Auditing staging builds against Figma to eliminate design and functional drift' },
      { name: 'Staging QA & Regression Testing', context: 'End-to-end testing across cross-platform release candidates (iOS/Android)' },
      { name: 'Defect Triage & Root-Cause Resolution', context: 'Diagnosing and resolving assessment scoring engine miscalibrations' },
      { name: 'Security & Data-Protection Constraints', context: 'Designing anonymised benchmark indexing and compliance workflows' }
    ]
  },
  {
    id: 'business-analysis-operations',
    name: 'Business Analysis & Operations',
    description:
      'Examining how operational systems operate, uncovering hidden bottlenecks, and engineering repeatable controls.',
    skills: [
      { name: 'Stakeholder Interviews & Requirements Gathering', context: 'Multi-department discovery across housing, legal, and commercial teams' },
      { name: 'As-Is & To-Be Business Process Mapping', context: 'Deconstructing complex statutory and municipal handoffs using BPMN 2.0' },
      { name: 'Business Rules & Escalation Logic', context: 'Formulating decision matrices, statutory dispute triggers, and escalation pathways' },
      { name: 'Systems Interaction & Dependency Analysis', context: 'Mapping cross-department data flows and ledger synchronization' },
      { name: 'Gap Analysis & Root-Cause Investigation', context: 'Investigating 37% misclassification across 1,900 municipal assets' },
      { name: 'SOP & BRD Development', context: 'Audit-ready specifications, reconciliation frameworks, and operating playbooks' },
      { name: 'RACI Governance Matrices', context: 'Establishing unambiguous operational ownership across siloed departments' },
      { name: 'Inventory Reconciliation & Internal Controls', context: 'Stock dispatch auditing and sales reconciliation handling 200–500 units/day' },
      { name: 'Data Extraction, Cleaning & Reconciliation', context: 'Extracting data from forms, PDFs, and multi-tab workbooks into structured databases' },
      { name: 'SQL & Python for Data Tasks', context: 'Data retrieval, discrepancy auditing, and record management' }
    ]
  },
  {
    id: 'data-ai-research',
    name: 'Data & AI Research',
    description:
      'Empirical evaluations, robustness benchmarks, unstructured document parsing, and agentic LLM workflows.',
    skills: [
      { name: 'Empirical Model Benchmarking & Robustness', context: 'Evaluating neuroimaging segmentation tools across scanner field strengths' },
      { name: 'Data Cleaning & Record Harmonization', context: 'Reconciling multi-source discrepancy ledgers and cleaning unstructured records' },
      { name: 'Prompt Engineering & Structured Outputs', context: 'Constraining LLM responses to JSON schemas for reliable application pipelines' },
      { name: 'AI Agent Workflows & Task Routing', context: 'Evaluating autonomous agent tooling, code generation, and multi-model dispatch' },
      { name: 'Exploratory Data Analysis & Statistics', context: 'Analyzing distribution shifts, outliers, and operational performance trends' }
    ]
  },
  {
    id: 'project-delivery-collaboration',
    name: 'Project Delivery & Collaboration',
    description:
      'Orchestrating cross-functional teams, managing delivery velocity, tracking milestones, and aligning stakeholders.',
    skills: [
      { name: 'Cross-Functional Squad Leadership', context: 'Leading multi-disciplinary squads spanning PM, design, engineering, QA, and ops' },
      { name: 'Agile & Sprint Coordination', context: 'Sprint ceremonies, backlog grooming, velocity tracking, and retrospective improvements' },
      { name: 'Milestone Planning & Dependency Tracking', context: 'Managing critical paths across mobile, web, and backend deliverables' },
      { name: 'Risk & Blocker Mitigation', context: 'Anticipating architectural bottlenecks, technical debt, and team impediments' },
      { name: 'Stakeholder Alignment & Executive Reporting', context: 'Synthesizing technical delivery status for executive and client reviews' }
    ]
  },
  {
    id: 'software-engineering-foundations',
    name: 'Software Engineering Foundations',
    description:
      'Hands-on engineering across modern frontend web systems, type safety, state modeling, and API integrations.',
    skills: [
      { name: 'Frontend Architecture & Single Page Apps', context: 'React, Next.js, and TypeScript implementations' },
      { name: 'Type Safety & Domain Modeling', context: 'Strict TypeScript interfaces and runtime validation' },
      { name: 'Responsive Layouts & Design Tokens', context: 'Tailwind CSS, CSS Grid, mobile-first design' },
      { name: 'State Management & Concurrency', context: 'Local state, optimistic updates, and immutable flows' },
      { name: 'RESTful API Integration & Error Handling', context: 'Network resiliency, error boundaries, async handling' },
      { name: 'Database Fundamentals & Schemas', context: 'Relational database architecture, PostgreSQL, Supabase' },
      { name: 'Web Accessibility (WCAG AA Compliance)', context: 'Semantic HTML, ARIA landmarks, keyboard navigation' },
      { name: 'Progressive Web Apps (PWA)', context: 'Service Workers, offline caching, Web App Manifest' },
      { name: 'Version Control & Git Workflows', context: 'Branch strategies, clean commits, pull request reviews' }
    ]
  }
];

export const toolsCategories: ToolCategory[] = [
  {
    id: 'product-delivery-tooling',
    name: 'Product & Project Delivery',
    description: 'Work management, roadmapping, ticket decomposition, and collaboration hubs.',
    tools: [
      { name: 'Jira', purpose: 'Agile backlog management, sprint tracking, epic decomposition' },
      { name: 'ClickUp', purpose: 'Project planning, milestone tracking, team task coordination, screen-specific engineering tickets, and delivery visibility' },
      { name: 'Trello', purpose: 'Kanban boards and client milestone management' },
      { name: 'Asana', purpose: 'Workflow automation, project timelines, deliverables tracking' },
      { name: 'Notion & Confluence', purpose: 'PRDs, FRDs, TRDs, developer wikis, and specification archives' },
      { name: 'Google Workspace', purpose: 'Documentation, sheets, collaborative slide presentations' }
    ]
  },
  {
    id: 'automation-workflows',
    name: 'Automation & Workflow Integration',
    description: 'Event-driven triggers, cross-platform data synchronization, and integration workflows.',
    tools: [
      { name: 'Airtable', purpose: 'Relational database-backed project trackers, CRM pipelines, and custom views' },
      { name: 'Zapier', purpose: 'Cross-platform trigger-action event workflows and automated lead routing' },
      { name: 'n8n', purpose: 'Node-based workflow automation, webhook handlers, and custom integrations' }
    ]
  },
  {
    id: 'ai-models-tooling',
    name: 'AI Models & Intelligent Development',
    description: 'AI-assisted code generation, autonomous coding agents, prompt engineering, and intelligent routers.',
    tools: [
      { name: 'Cline', purpose: 'Autonomous AI coding agent with command-line execution and workspace modification' },
      { name: 'Claude Code', purpose: 'Agentic terminal engineering, deep codebase exploration, and refactoring' },
      { name: 'Google AI Studio', purpose: 'Rapid interactive application prototyping, model tuning, and prompt testing' },
      { name: 'Codex / Copilot', purpose: 'AI code generation, function scaffolding, and real-time completions' },
      { name: 'Agent Router', purpose: 'Multi-model orchestration, fallback routing, and task specialization' }
    ]
  },
  {
    id: 'business-systems-process',
    name: 'Business Systems & Process Workflows',
    description: 'Tools for process mapping, architectural flowcharts, enterprise ERP, and operations.',
    tools: [
      { name: 'Microsoft Visio', purpose: 'Enterprise As-Is and To-Be process mapping, swimlanes, and BPMN compliance' },
      { name: 'Miro', purpose: 'Collaborative process discovery, user journey mapping, and workshop facilitation' },
      { name: 'Lucidchart', purpose: 'Cloud architecture diagrams, system interaction schemas, and operational flowcharts' },
      { name: 'QuickBooks', purpose: 'Sales receipts, operational records, and financial transaction tracking' },
      { name: 'SAP', purpose: 'Enterprise inventory tracking, order reconciliation, and dispatch auditing' },
      { name: 'Odoo', purpose: 'Integrated business operations and warehouse inventory management' }
    ]
  },
  {
    id: 'data-visualization-tooling',
    name: 'Data & Visualization',
    description: 'Data analysis, business intelligence, query inspection, and interactive dashboards.',
    tools: [
      { name: 'Power BI', purpose: 'Interactive business intelligence dashboards, KPI models, and executive reporting' },
      { name: 'Tableau', purpose: 'Visual data exploration, multi-dimensional charting, and analytics' },
      { name: 'Microsoft Excel (Advanced)', purpose: 'Complex ledger reconciliation, multi-tab VLOOKUP/INDEX-MATCH, and audit sheets' },
      { name: 'Metabase', purpose: 'Embedded SQL analytics, team dashboards, and data querying' }
    ]
  },
  {
    id: 'technical-spec-prototyping',
    name: 'Prototyping, APIs & Systems',
    description: 'API contracts, database specifications, interface design, and development utilities.',
    tools: [
      { name: 'Postman', purpose: 'API endpoint inspection, payload validation, mock servers' },
      { name: 'Swagger / OpenAPI', purpose: 'REST API documentation and contract specifications' },
      { name: 'Figma & FigJam', purpose: 'Interface wireframing, design-to-build reviews, and journey mapping' },
      { name: 'PostgreSQL & TypeORM', purpose: 'Entity-relationship schema modelling and database constraints' },
      { name: 'Amplitude', purpose: 'Product telemetry, event tracking, user funnel drop-offs' },
      { name: 'Vitest', purpose: 'Unit and component test runner for fast, modern test suites' },
      { name: 'Git & GitHub', purpose: 'Version control, feature branching, code reviews' }
    ]
  },
  {
    id: 'languages-dev-stacks',
    name: 'Languages & Development Frameworks',
    description: 'Programming, querying, and web technologies used in technical builds and specifications.',
    tools: [
      { name: 'Python', purpose: 'Scripting, research data analysis, computational evaluation' },
      { name: 'SQL', purpose: 'Relational database queries, data manipulation, aggregations, reconciliation' },
      { name: 'TypeScript & JavaScript', purpose: 'Type-safe web applications, asynchronous logic, API integration' },
      { name: 'React & Next.js', purpose: 'Component-driven interfaces, server rendering, web applications' },
      { name: 'React Native', purpose: 'Mobile reading application delivery in StoryTime for Kids' },
      { name: 'HTML5 & CSS3', purpose: 'Semantic markup, accessible structure, and modern web styling' },
      { name: 'Node.js', purpose: 'Server-side runtime, API routes, and backend service integration' },
      { name: 'Supabase', purpose: 'PostgreSQL backend-as-a-service, authentication, and real-time database' },
      { name: 'Sanity', purpose: 'Headless CMS integration in content and reading products' },
      { name: 'Tailwind CSS', purpose: 'Responsive interface styling and design system tokens' }
    ]
  }
];
