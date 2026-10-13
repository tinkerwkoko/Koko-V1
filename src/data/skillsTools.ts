import { SkillCategory, ToolCategory } from '../types';

export const skillsCategories: SkillCategory[] = [
  {
    id: 'product-management',
    name: 'Product Management & Product Thinking',
    description:
      'Translating problem spaces into validated specifications, clear trade-offs, and aligned engineering backlogs.',
    skills: [
      { name: 'Product Discovery & Problem Framing', context: 'StoryTime, PriceX, CredLane' },
      { name: 'Product Requirements (PRD, FRD, TRD)', context: 'Authoring rigorous specifications with edge-case handling' },
      { name: 'User Journey & Empathy Mapping', context: 'Deconstructing end-to-end customer friction points' },
      { name: 'MVP Definition & Scope Control', context: 'Identifying leanest testable increments' },
      { name: 'Feature Prioritisation & Trade-offs', context: 'Framework-driven valuation (RICE, MoSCoW, Impact/Effort)' },
      { name: 'Roadmapping & Milestone Planning', context: 'Connecting high-level vision to delivery sprints' },
      { name: 'Backlog Management & Ticket Decomposition', context: '114 tickets across 11 epics on CredLane' },
      { name: 'Product Metrics & Success Criteria', context: 'Defining actionable leading and lagging indicators' },
      { name: 'Competitive & Opportunity Analysis', context: 'Market differentiation and positioning' },
      { name: 'App Store & Launch Release Coordination', context: 'Google Play & Apple App Store compliance' }
    ]
  },
  {
    id: 'business-analysis',
    name: 'Business Analysis & Process Design',
    description:
      'Examining how operational systems operate, uncovering hidden bottlenecks, and engineering repeatable controls.',
    skills: [
      { name: 'Requirements Elicitation & Stakeholder Interviews', context: 'Multi-department discovery at Ealing Council' },
      { name: 'As-Is & To-Be Business Process Mapping', context: 'Eliminating orphaned handoffs via BPMN 2.0' },
      { name: 'Business Requirements Documents (BRD)', context: 'Audit-ready specifications and traceability' },
      { name: 'Standard Operating Procedures (SOPs)', context: 'Actionable step-by-step operational playbooks' },
      { name: 'RACI Governance Matrices', context: 'Clarifying operational ownership across siloed departments' },
      { name: 'Root Cause & Gap Analysis', context: 'Investigating 37% misclassification in 1,900 assets' },
      { name: 'Business Rules & Escalation Logic', context: 'Designing fail-safe compliance pathways' },
      { name: 'Systems Interaction & Dependency Analysis', context: 'Mapping ERP, Finance, and field operations handoffs' },
      { name: 'Statutory Process Documentation', context: 'Leasehold enfranchisement deadline controls' },
      { name: 'Arrears & Reconciliation Protocols', context: 'Public housing debt recovery workflows' }
    ]
  },
  {
    id: 'software-development',
    name: 'Software Development',
    description:
      'Hands-on engineering across modern frontend web systems, type safety, state modeling, and API integrations.',
    skills: [
      { name: 'Frontend Architecture & Single Page Apps', context: 'React, Next.js, and TypeScript implementations' },
      { name: 'Type Safety & Domain Modeling', context: 'Strict TypeScript interfaces and runtime validation' },
      { name: 'Responsive Layouts & Design System Tokens', context: 'Tailwind CSS, CSS Grid, mobile-first design' },
      { name: 'State Management & Concurrency', context: 'Local state, optimistic updates, and immutable flows' },
      { name: 'RESTful API Integration & Validation', context: 'Network resiliency, error boundaries, async handling' },
      { name: 'Database Fundamentals & Schemas', context: 'SQL queries, relational structures, Supabase/PostgreSQL' },
      { name: 'Web Accessibility (WCAG AA Compliance)', context: 'Semantic HTML, ARIA landmarks, keyboard traps' },
      { name: 'Progressive Web Apps (PWA)', context: 'Service Workers, offline caching, Web App Manifest' },
      { name: 'Version Control & Git Workflows', context: 'Branch strategies, clean commits, pull request reviews' },
      { name: 'Testing & Code Quality', context: 'Unit testing, regression matrices, linting discipline' }
    ]
  },
  {
    id: 'data-ai-research',
    name: 'Data, AI & Research',
    description:
      'Grounding decisions in empirical data, structured querying, and rigorous research methodologies.',
    skills: [
      { name: 'Structured SQL Querying & Aggregation', context: 'Data extraction, joins, window functions' },
      { name: 'Data Cleaning, Validation & Profiling', context: 'Detecting anomalies, missing records, discrepancies' },
      { name: 'Data Interpretation & Metric Dashboards', context: 'Power BI visualizations and trend analysis' },
      { name: 'Computational Research Methodology', context: 'Literature synthesis and rigorous testing protocols' },
      { name: 'Dataset Exploration & Quality Assessment', context: 'Neuroimaging data heterogeneity analysis' },
      { name: 'AI/ML Model Robustness Evaluation', context: 'Brain MRI segmentation tool benchmarking' },
      { name: 'Algorithmic Problem Solving', context: 'Computer Science core algorithms and data structures' }
    ]
  },
  {
    id: 'project-delivery',
    name: 'Project Delivery & Collaboration',
    description:
      'Bridging diverse stakeholders, driving agile execution, and maintaining momentum across multidisciplinary teams.',
    skills: [
      { name: 'Agile & Scrum Ceremony Facilitation', context: 'Sprint planning, standups, grooming, retrospectives' },
      { name: 'Engineering Handoff & Technical Alignment', context: 'Gherkin acceptance criteria, API contract review' },
      { name: 'Cross-Functional Team Leadership', context: 'Coordinating PMs, designers, and software engineers' },
      { name: 'Risk Identification & Blocker Resolution', context: 'Proactive escalation and dependency de-risking' },
      { name: 'Technical Documentation & Knowledge Bases', context: 'Confluence, Notion, developer wiki curation' },
      { name: 'Continuous Feedback Loops & Iteration', context: 'Post-launch analytics and user feedback integration' }
    ]
  }
];

export const toolsCategories: ToolCategory[] = [
  {
    id: 'languages',
    name: 'Languages',
    description: 'Core programming, querying, and markup languages used in technical projects.',
    tools: [
      { name: 'TypeScript', purpose: 'Type-safe frontend and full-stack development' },
      { name: 'JavaScript (ES6+)', purpose: 'Web logic, DOM scripting, modern asynchronous execution' },
      { name: 'Python', purpose: 'Scripting, research data analysis, computational evaluation' },
      { name: 'SQL', purpose: 'Relational database queries, data manipulation, aggregations' },
      { name: 'Java', purpose: 'Object-oriented programming, data structures, academic foundations' },
      { name: 'HTML5', purpose: 'Semantic structure, accessible markup, document standards' },
      { name: 'CSS3', purpose: 'Responsive styles, CSS Grid, Flexbox, custom properties' }
    ]
  },
  {
    id: 'frontend-app-dev',
    name: 'Frontend & Application Development',
    description: 'Modern component libraries, frameworks, and web platform tooling.',
    tools: [
      { name: 'React', purpose: 'Component-driven user interfaces, hooks, state architecture' },
      { name: 'Next.js', purpose: 'Server rendering, static generation, file-based routing' },
      { name: 'Tailwind CSS', purpose: 'Utility-first responsive design tokens and layouts' },
      { name: 'Node.js', purpose: 'Server-side runtime, build tooling, package ecosystems' },
      { name: 'Supabase', purpose: 'PostgreSQL database backend, authentication, Row Level Security' },
      { name: 'Service Workers & PWA', purpose: 'Offline caching, web app manifests, background sync' }
    ]
  },
  {
    id: 'data-visualisation',
    name: 'Data & Visualisation',
    description: 'Tools for business intelligence, telemetry reporting, and dataset profiling.',
    tools: [
      { name: 'Power BI', purpose: 'Interactive business intelligence dashboards and reporting' },
      { name: 'Amplitude', purpose: 'Product analytics, event tracking, user funnel drop-offs' },
      { name: 'Google Analytics 4', purpose: 'Web traffic telemetry, acquisition channels, conversion events' },
      { name: 'Excel / Google Sheets', purpose: 'Data modeling, pivot tables, financial reconciliations' }
    ]
  },
  {
    id: 'apis-testing-dev',
    name: 'APIs, Testing & Developer Tools',
    description: 'Environment utilities, API inspection, testing suites, and version control.',
    tools: [
      { name: 'Git & GitHub', purpose: 'Version control, feature branching, code reviews, pull requests' },
      { name: 'Postman', purpose: 'API endpoint inspection, payload validation, mock servers' },
      { name: 'Swagger / OpenAPI', purpose: 'REST API documentation and contract specifications' },
      { name: 'Vercel', purpose: 'Continuous deployment, preview environments, edge hosting' },
      { name: 'Vitest', purpose: 'Unit and component test suites' },
      { name: 'Playwright', purpose: 'End-to-end browser testing and automation' },
      { name: 'Chrome DevTools', purpose: 'Performance profiling, network waterfall, accessibility audits' }
    ]
  },
  {
    id: 'product-project-mgmt',
    name: 'Product, Design & Project Management',
    description: 'Work management, roadmapping, ticket decomposition, and collaboration hubs.',
    tools: [
      { name: 'Jira', purpose: 'Agile backlog management, sprint tracking, epic decomposition' },
      { name: 'ClickUp', purpose: 'Project planning, milestone tracking, team task coordination' },
      { name: 'Asana', purpose: 'Workflow automation, project timelines, deliverables tracking' },
      { name: 'Notion', purpose: 'Product documentation, PRDs, research wikis, knowledge bases' },
      { name: 'Confluence', purpose: 'Enterprise specifications, meeting notes, requirements archives' },
      { name: 'Trello', purpose: 'Kanban boards and rapid lightweight task tracking' },
      { name: 'Airtable', purpose: 'Relational data tracking, inventory matrices, survey analysis' },
      { name: 'Tally', purpose: 'User feedback collection, survey forms, research intake' }
    ]
  },
  {
    id: 'research-documentation',
    name: 'Research & Documentation',
    description: 'Diagramming, UX research, wireframing, and multi-party alignment.',
    tools: [
      { name: 'Figma', purpose: 'Interface wireframes, interactive prototypes, design review' },
      { name: 'FigJam', purpose: 'Brainstorming, user journey maps, collaborative discovery' },
      { name: 'Miro', purpose: 'Interactive workshops, empathy mapping, system diagrams' },
      { name: 'Whimsical', purpose: 'Rapid flowcharting, sitemaps, low-fidelity wireframing' },
      { name: 'Microsoft Visio', purpose: 'Enterprise BPMN 2.0 process modeling, RACI diagrams' },
      { name: 'Loom', purpose: 'Asynchronous product walkthroughs, feature demonstrations' },
      { name: 'Google Workspace', purpose: 'Documentation, sheets, collaborative slide presentations' }
    ]
  }
];
