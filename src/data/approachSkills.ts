export interface WorkingStage {
  number: string;
  title: string;
  description: string;
  output: string;
}

export interface DisciplineSkill {
  title: string;
  description: string;
}

export interface DisciplineGroup {
  id: string;
  number: string;
  title: string;
  description: string;
  skills: DisciplineSkill[];
}

export interface InstrumentItem {
  name: string;
  description: string;
}

export interface InstrumentGroup {
  id: string;
  number: string;
  title: string;
  description: string;
  instruments: InstrumentItem[];
}

export const workingStages: WorkingStage[] = [
  {
    number: '01',
    title: 'Understand the context',
    description:
      'I establish the business objectives, users, stakeholders and circumstances behind the work. This involves asking questions, reviewing available information and understanding the constraints within which the organisation operates.',
    output: 'A shared understanding of the problem, objectives, stakeholders and constraints.'
  },
  {
    number: '02',
    title: 'Investigate and analyse',
    description:
      'I examine existing processes, workflows, data and system behaviour. I look for gaps, bottlenecks, inconsistencies, dependencies and root causes before deciding what kind of intervention is needed.',
    output: 'Documented findings, process insights, identified gaps and clearly defined needs.'
  },
  {
    number: '03',
    title: 'Define the solution',
    description:
      'I translate the findings into a workable direction. Depending on the engagement, this may involve product scope, business requirements, user flows, business rules, data models, API contracts, technical specifications and acceptance criteria. I also consider feasibility, dependencies, edge cases and release priorities.',
    output: 'An agreed solution direction and documentation that stakeholders and delivery teams can work from.'
  },
  {
    number: '04',
    title: 'Coordinate implementation',
    description:
      'I work with designers, engineers and stakeholders to clarify requirements, organise work, prioritise backlogs, address dependencies and resolve questions as implementation progresses. I help keep the delivered work aligned with the agreed direction.',
    output: 'Aligned stakeholders, actionable tasks and coordinated progress towards delivery.'
  },
  {
    number: '05',
    title: 'Test, evaluate and improve',
    description:
      'I review implementations against requirements, support functional testing and UAT, investigate defects and coordinate their resolution. Where product data and user feedback are available, I use them to evaluate performance and identify what needs further attention.',
    output: 'Verified functionality, documented issues and evidence to guide subsequent improvements.'
  }
];

export const disciplineGroups: DisciplineGroup[] = [
  {
    id: 'product-management-strategy-consulting',
    number: '01',
    title: 'Product Management, Strategy & Consulting',
    description:
      'Turning business opportunities and product ideas into defined, viable solutions, with clear priorities and an achievable path to delivery.',
    skills: [
      {
        title: 'Product Discovery & Problem Definition',
        description:
          'Investigating user needs, business opportunities, existing products and underlying problems.'
      },
      {
        title: 'Product & Business Consulting',
        description:
          'Assessing product opportunities, examining operational challenges and advising on changes to products, processes and technology.'
      },
      {
        title: 'Product Strategy & Opportunity Assessment',
        description:
          'Evaluating market context, business objectives, user needs and product feasibility to inform direction.'
      },
      {
        title: 'MVP Scoping & Roadmap Sequencing',
        description:
          'Identifying the smallest useful release, defining scope and sequencing product development priorities.'
      },
      {
        title: 'PRD, FRD & TRD Authoring',
        description:
          'Developing product, functional and technical specifications, including workflows, business rules and edge cases.'
      },
      {
        title: 'User Stories & Acceptance Criteria',
        description:
          'Translating requirements into actionable user stories, acceptance criteria and engineering tasks.'
      },
      {
        title: 'User Flows & Screen-Level Specifications',
        description: 'Defining interface journeys, screen behaviour, system states and transitions.'
      },
      {
        title: 'Backlog Management & Prioritisation',
        description:
          'Decomposing product requirements into manageable work items, maintaining delivery backlogs and resolving priority conflicts.'
      },
      {
        title: 'Stakeholder & Client Walkthroughs',
        description:
          'Presenting product decisions, prototypes and specifications to founders, clients, business stakeholders and technical teams.'
      }
    ]
  },
  {
    id: 'business-analysis-operations',
    number: '02',
    title: 'Business Analysis & Operations',
    description:
      'Examining how organisations operate, identifying process and information gaps, and defining improvements that can be implemented and maintained.',
    skills: [
      {
        title: 'Stakeholder Interviews & Requirements Elicitation',
        description:
          'Gathering business and user requirements across departments, roles and operational environments.'
      },
      {
        title: 'As-Is & To-Be Process Mapping',
        description:
          'Documenting existing processes and designing improved workflows, including BPMN-based process models.'
      },
      {
        title: 'Business Rules & Decision Logic',
        description:
          'Defining operational rules, decision criteria, escalation triggers and exception handling.'
      },
      {
        title: 'Systems Interaction & Dependency Analysis',
        description:
          'Examining how departments, applications, records and operational processes exchange information.'
      },
      {
        title: 'Gap Analysis & Root-Cause Investigation',
        description:
          'Identifying discrepancies, inefficiencies and the underlying causes of operational problems.'
      },
      {
        title: 'SOP & BRD Development',
        description:
          'Producing business requirements documents, standard operating procedures, reconciliation frameworks and operational documentation.'
      },
      {
        title: 'RACI & Governance Frameworks',
        description:
          'Clarifying responsibility, accountability, consultation and ownership across teams and departments.'
      },
      {
        title: 'Operational Controls & Inventory Reconciliation',
        description:
          'Reviewing inventory records, dispatch processes, purchasing records and internal controls.'
      },
      {
        title: 'Data Extraction, Cleaning & Reconciliation',
        description:
          'Consolidating information from spreadsheets, forms, PDFs and business records into structured datasets.'
      },
      {
        title: 'SQL & Python for Business Analysis',
        description:
          'Using queries and scripts to retrieve, inspect, reconcile and analyse operational data.'
      }
    ]
  },
  {
    id: 'technical-systems-requirements-engineering',
    number: '03',
    title: 'Technical Systems & Requirements Engineering',
    description:
      'Working through the technical detail that connects business and product requirements to system behaviour and implementation.',
    skills: [
      {
        title: 'Functional & Technical Specification',
        description:
          'Defining expected system behaviour, functional requirements, technical constraints and implementation details.'
      },
      {
        title: 'API Contract Definition & Inspection',
        description:
          'Documenting REST endpoints, request and response payloads, validation rules, error codes and integration behaviour.'
      },
      {
        title: 'Database Schema Review & Entity-Relationship Modelling',
        description:
          'Working with relational schemas, entity relationships, data constraints and database structures.'
      },
      {
        title: 'Frontend & Backend Dependency Mapping',
        description:
          'Connecting interface requirements and application states to backend services, APIs and database behaviour.'
      },
      {
        title: 'Authentication & Session Specifications',
        description:
          'Documenting authentication flows, password hashing, token management, session behaviour and access controls.'
      },
      {
        title: 'Business Logic & System Behaviour',
        description:
          'Defining calculations, validation rules, state transitions, permissions and exception handling.'
      },
      {
        title: 'Technical Feasibility Assessment',
        description:
          'Evaluating implementation constraints, dependencies and hardware or software trade-offs before development.'
      },
      {
        title: 'AI-Assisted Interactive Prototyping',
        description:
          'Building working prototypes to explore product concepts, demonstrate workflows and clarify requirements.'
      },
      {
        title: 'Design-to-Build Reviews',
        description:
          'Comparing implemented interfaces against approved designs and specifications to identify functional and visual discrepancies.'
      },
      {
        title: 'Security & Data-Protection Requirements',
        description:
          'Considering access controls, data handling, privacy requirements and protection of sensitive information in product specifications.'
      }
    ]
  },
  {
    id: 'data-analytics-ai-research',
    number: '04',
    title: 'Data, Analytics & AI Research',
    description:
      'Using structured analysis, empirical evaluation and AI-assisted methods to investigate data, assess system performance and support informed decisions.',
    skills: [
      {
        title: 'Exploratory Data Analysis & Statistics',
        description:
          'Examining distributions, outliers, patterns, relationships and performance trends.'
      },
      {
        title: 'Data Cleaning & Record Harmonisation',
        description: 'Preparing, standardising and reconciling information from multiple sources.'
      },
      {
        title: 'Empirical Model Benchmarking & Robustness Evaluation',
        description:
          'Comparing model outputs and evaluating performance across datasets, conditions and variations in input data.'
      },
      {
        title: 'Prompt Engineering & Structured Outputs',
        description:
          'Designing prompts and constraining model responses to structured formats such as JSON schemas.'
      },
      {
        title: 'AI Model Evaluation',
        description:
          'Examining model outputs, scoring behaviour, reliability and alignment with intended product requirements.'
      },
      {
        title: 'AI Agent Workflows & Task Routing',
        description:
          'Exploring agent-based workflows, autonomous coding tools, task delegation and multi-model orchestration.'
      },
      {
        title: 'Data Interpretation & Reporting',
        description:
          'Turning analytical findings into useful observations, performance summaries and recommendations.'
      }
    ]
  },
  {
    id: 'project-delivery-collaboration',
    number: '05',
    title: 'Project Delivery & Collaboration',
    description:
      'Organising people, priorities and dependencies to move work from definition through implementation.',
    skills: [
      {
        title: 'Cross-Functional Team Coordination',
        description:
          'Working across product, design, frontend, backend, QA, DevOps, data and business functions.'
      },
      {
        title: 'Agile & Sprint Coordination',
        description:
          'Supporting sprint planning, backlog refinement, delivery reviews and retrospectives.'
      },
      {
        title: 'Milestone Planning & Dependency Tracking',
        description:
          'Establishing delivery milestones, monitoring critical paths and identifying dependencies.'
      },
      {
        title: 'Engineering Ticket Decomposition',
        description:
          'Breaking product and technical requirements into actionable tasks with clear expected outcomes.'
      },
      {
        title: 'Risk & Blocker Management',
        description:
          'Identifying delivery risks, technical dependencies, unresolved requirements and implementation blockers.'
      },
      {
        title: 'Stakeholder Alignment & Executive Reporting',
        description:
          'Communicating delivery progress, decisions, risks and outstanding issues to clients, leadership and project stakeholders.'
      }
    ]
  },
  {
    id: 'software-engineering-foundations',
    number: '06',
    title: 'Software Engineering Foundations',
    description:
      'Applying practical software development knowledge to product definition, technical investigation, prototyping and implementation discussions.',
    skills: [
      {
        title: 'Frontend Architecture & Single-Page Applications',
        description:
          'Working with component-based application structures, React, Next.js and TypeScript.'
      },
      {
        title: 'Type Safety & Domain Modelling',
        description:
          'Defining TypeScript interfaces, application data structures and validation patterns.'
      },
      {
        title: 'State Management & Application Behaviour',
        description:
          'Understanding local state, application flows, asynchronous operations and data updates.'
      },
      {
        title: 'REST API Integration & Error Handling',
        description:
          'Working with API integrations, network requests, response handling and application error states.'
      },
      {
        title: 'Database Fundamentals & Relational Schemas',
        description:
          'Understanding relational database structures, PostgreSQL and backend data relationships.'
      },
      {
        title: 'Progressive Web Applications',
        description:
          'Working with service workers, offline caching and web application manifests.'
      },
      {
        title: 'Version Control & Git Workflows',
        description:
          'Using Git and GitHub for version control, branching, commits and collaborative development.'
      }
    ]
  }
];

export const instrumentGroups: InstrumentGroup[] = [
  {
    id: 'product-project-delivery',
    number: '01',
    title: 'Product & Project Delivery',
    description: 'Planning, roadmapping, ticket management, documentation and team coordination.',
    instruments: [
      { name: 'Jira', description: 'Agile backlogs, sprint tracking and epic decomposition.' },
      {
        name: 'ClickUp',
        description: 'Project planning, milestone tracking, engineering tickets and delivery visibility.'
      },
      { name: 'Trello', description: 'Kanban boards and client milestone management.' },
      { name: 'Asana', description: 'Project timelines, workflow coordination and deliverable tracking.' },
      {
        name: 'Notion & Confluence',
        description: 'Product documentation, technical specifications, knowledge bases and developer wikis.'
      },
      {
        name: 'Google Workspace',
        description: 'Collaborative documents, spreadsheets, presentations and project records.'
      }
    ]
  },
  {
    id: 'automation-workflow-integration',
    number: '02',
    title: 'Automation & Workflow Integration',
    description:
      'Connecting applications, automating repetitive tasks and coordinating information across systems.',
    instruments: [
      {
        name: 'Airtable',
        description: 'Structured trackers, relational records, CRM pipelines and custom views.'
      },
      {
        name: 'Zapier',
        description: 'Trigger-based integrations, automated notifications and cross-platform workflows.'
      },
      {
        name: 'n8n',
        description: 'Visual workflow automation, webhook handling and custom integrations.'
      },
      {
        name: 'Python Automation',
        description: 'Custom scripts, automated data processing and scheduled operational workflows.'
      }
    ]
  },
  {
    id: 'ai-models-intelligent-development',
    number: '03',
    title: 'AI Models & Intelligent Development',
    description: 'AI-assisted development, prototyping, model interaction and agent-based workflows.',
    instruments: [
      {
        name: 'Claude Code',
        description: 'Codebase exploration, terminal-based development and refactoring.'
      },
      {
        name: 'Codex & GitHub Copilot',
        description: 'Code generation, function scaffolding and development assistance.'
      },
      { name: 'Cline', description: 'Agent-assisted coding and workspace-level development tasks.' },
      {
        name: 'Google AI Studio',
        description: 'Interactive application prototyping, prompt testing and model experimentation.'
      },
      {
        name: 'Agent Router',
        description: 'Multi-model orchestration, task routing and fallback workflows.'
      }
    ]
  },
  {
    id: 'business-systems-process-workflows',
    number: '04',
    title: 'Business Systems & Process Workflows',
    description: 'Business process mapping, operational records, enterprise systems and workflow analysis.',
    instruments: [
      {
        name: 'Microsoft Visio',
        description: 'Process maps, swimlanes and business workflow diagrams.'
      },
      {
        name: 'Miro',
        description: 'Collaborative discovery, user journeys and workshop facilitation.'
      },
      {
        name: 'Lucidchart',
        description: 'System interaction diagrams, process flows and architecture visualisation.'
      },
      {
        name: 'QuickBooks',
        description: 'Financial records, sales receipts and transaction tracking.'
      },
      { name: 'SAP', description: 'Enterprise inventory, order and dispatch records.' },
      { name: 'Odoo', description: 'Integrated business operations and warehouse management.' }
    ]
  },
  {
    id: 'data-visualisation',
    number: '05',
    title: 'Data & Visualisation',
    description: 'Data extraction, reconciliation, analysis, reporting and product analytics.',
    instruments: [
      {
        name: 'Microsoft Excel',
        description:
          'Advanced formulas, lookup functions, multi-sheet reconciliation and audit workbooks.'
      },
      {
        name: 'Power BI',
        description: 'Interactive dashboards, KPI reporting and business intelligence.'
      },
      { name: 'Tableau', description: 'Data exploration and visual analytics.' },
      {
        name: 'Metabase',
        description: 'SQL-based querying, embedded analytics and team dashboards.'
      },
      {
        name: 'Amplitude',
        description: 'Product telemetry, event tracking and user funnel analysis.'
      }
    ]
  },
  {
    id: 'prototyping-apis-systems',
    number: '06',
    title: 'Prototyping, APIs & Systems',
    description:
      'Interface design, API inspection, database modelling, testing and development utilities.',
    instruments: [
      {
        name: 'Postman',
        description: 'API inspection, request validation, payload testing and mock servers.'
      },
      {
        name: 'Swagger / OpenAPI',
        description: 'REST API documentation and contract definition.'
      },
      {
        name: 'Figma & FigJam',
        description: 'Wireframes, interface specifications, design reviews and collaborative mapping.'
      },
      {
        name: 'PostgreSQL & TypeORM',
        description: 'Relational data structures, entity modelling and database constraints.'
      },
      {
        name: 'Supabase',
        description: 'PostgreSQL-backed application services, authentication and database functionality.'
      },
      { name: 'Vitest', description: 'Unit and component testing.' },
      {
        name: 'Git & GitHub',
        description: 'Version control, branching, collaboration and code review workflows.'
      }
    ]
  },
  {
    id: 'languages-development-frameworks',
    number: '07',
    title: 'Languages & Development Frameworks',
    description:
      'Programming, querying and web technologies used in technical analysis, prototyping and software development.',
    instruments: [
      {
        name: 'Python',
        description: 'Scripting, data analysis, research and computational evaluation.'
      },
      {
        name: 'SQL',
        description: 'Relational queries, data manipulation, aggregation and reconciliation.'
      },
      {
        name: 'JavaScript & TypeScript',
        description: 'Application logic, type-safe development and API integration.'
      },
      {
        name: 'React & Next.js',
        description: 'Component-based interfaces and web application development.'
      },
      { name: 'React Native', description: 'Cross-platform mobile application development.' },
      {
        name: 'HTML5 & CSS3',
        description: 'Semantic markup, accessible interfaces and responsive styling.'
      },
      { name: 'Node.js', description: 'JavaScript runtime and backend application development.' },
      {
        name: 'Tailwind CSS',
        description: 'Utility-based styling and responsive interface development.'
      },
      {
        name: 'Sanity',
        description: 'Headless content management and content integration.'
      }
    ]
  }
];
