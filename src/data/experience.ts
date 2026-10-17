import { ExperienceEntry } from '../types';

export const experienceData: ExperienceEntry[] = [
  {
    company: 'SkillSift',
    role: 'Technical Product Manager',
    period: 'March 2026 – Present',
    arrangement: 'Independent Product Engagement',
    website: 'https://skillsift.online',
    summary:
      'SkillSift is a talent pipeline designed to help early-career African professionals demonstrate their capabilities through structured assessments and verified profiles, while enabling employers to discover relevant candidates through a talent discovery dashboard. Previously known as SkillBridge and CredLane, SkillSift is the current name of the same product. As Technical Product Manager, I work across product definition, technical specifications, engineering coordination, quality assurance, competitive analysis, and launch preparation. My primary product areas are Authentication, Talent Onboarding, Employer Onboarding, and the Talent Dashboard.',
    responsibilities: [
      'Owned core product requirements: Authored and maintained the Product Requirements Document (PRD), Functional Requirements Document (FRD), and Technical Requirements Document (TRD), with the latest recorded PRD at version 1.1.',
      'Maintained the data-model specifications: Developed and reviewed versioned entity-relationship documentation through version 8, connecting product requirements, user flows, data entities, and implementation constraints.',
      'Specified authentication and session management: Defined requirements involving PostgreSQL, TypeORM, Argon2 password hashing, JWTs, refresh-token rotation, httpOnly cookies, CORS, SameSite settings, Google and LinkedIn OAuth, and Resend email delivery. (Requirements specified for the product, not a claim of personal implementation of every component).',
      'Designed the talent onboarding journey: Defined the flow from landing-page call to action through registration, OTP verification, role-track selection, profile completion, and assessment progression.',
      'Defined employer onboarding and discovery: Specified work-email registration, OTP verification, mandatory employer onboarding, and access to the talent discovery dashboard.',
      'Translated designs into engineering work: Converted requirements and Figma designs into screen-specific tickets, user stories, descriptions, dependencies, and acceptance criteria across design, frontend, and backend workstreams.',
      'Coordinated cross-functional delivery: Managed requirements and ticket coordination involving a seven-developer frontend team and other contributors, using ClickUp and supporting documentation to track implementation and resolve gaps.',
      'Integrated QA into delivery: Tested staging builds across talent and employer journeys, compared implementations against Figma and approved specifications, documented discrepancies, and coordinated defect resolution.',
      'Identified and resolved a scoring issue: During assessment QA, identified a miscalibration in the assessment-scoring engine. The issue has since been fixed.',
      'Defined the assessment experience: Specified the three-stage assessment journey, timed assessment rules, violation handling, automatic submission conditions, employability-tier requirements, and a 14-day retake restriction.',
      'Contributed to competitive analysis and launch planning: Analysed Haystack\'s talent and employer journeys, developed a target list of 20 prospective employers, mapped potential warm introductions, and contributed community-distribution plans and employer-facing product messaging.'
    ],
    tools: [
      'PostgreSQL',
      'TypeORM',
      'JWT',
      'Argon2',
      'Google & LinkedIn OAuth',
      'Resend',
      'Figma',
      'ClickUp',
      'Product Documentation'
    ],
    outcomes: [
      'Established detailed product and technical specifications, coordinated implementation across key product areas, and identified and helped resolve a scoring-engine issue during QA.'
    ],
    note: 'As of October 2026, SkillSift is being finalised ahead of launch. It should not be described as publicly launched.'
  },
  {
    company: 'PriceX',
    role: 'Technical Product Manager',
    period: 'June 2026 – September 2026',
    arrangement: 'Independent Product Engagement',
    summary:
      'PriceX is an e-commerce platform designed to support the operational needs of offline Nigerian merchants transitioning to digital commerce. As the sole Product Manager, I worked across product discovery, solution definition, technical documentation, and prototyping, translating the business concept into a functional demonstration and implementation-ready specifications.',
    responsibilities: [
      'Built a working end-to-end prototype: Personally developed a functional application prototype using AI-assisted tools, including Stitch and Google AI Studio, to demonstrate the proposed product experience and workflows.',
      'Translated the concept into a technical specification: Authored the Product Requirements Document (PRD), Functional Requirements Document (FRD), and Technical Requirements Document (TRD), defining product scope, functional behaviour, system expectations, and implementation considerations.',
      'Defined the product experience screen by screen: Documented screen specifications, user journeys, interface behaviour, business rules, and interaction requirements across the application.',
      'Specified API contracts: Documented API requirements and expected interactions to help align frontend behaviour, backend responsibilities, and data exchange.',
      'Established a design system: Defined reusable interface patterns and design conventions to support consistency across the product.',
      'Mapped core commerce workflows: Specified requirements for merchant operations, storefronts, inventory, order management, checkout, and related business processes.',
      'Accounted for real operating conditions: Considered offline merchant workflows and seller-data handling requirements, including relevant Nigerian data protection considerations.',
      'Presented the working prototype to stakeholders: Walked the client and developer through the application to demonstrate intended behaviour, clarify requirements, and align on implementation direction.'
    ],
    tools: [
      'Stitch',
      'Google AI Studio',
      'Product Documentation',
      'API Specifications',
      'Interface Design Workflows'
    ],
    outcomes: [
      'Produced a working end-to-end application prototype and a structured set of product and technical specifications to guide further development.'
    ],
    note: 'Prototype and product definition completed during the engagement. (Demonstration prototype for client and developer handoff, not publicly launched).'
  },
  {
    company: 'Emerj LLC',
    role: 'Technical Product Manager',
    period: '2025 – Present',
    arrangement: 'Remote',
    summary:
      'Following the HNG Technical Product Management programme hosted by Emerj LLC, continued as a Technical Product Manager driving cross-functional definition, technical architecture specifications, agile backlogs, and multi-disciplinary squad releases across client and incubator products.',
    responsibilities: [
      'Coordinate cross-functional squads across product, design, frontend, backend, mobile, QA, DevOps, data, marketing, and operations.',
      'Translate high-level commercial objectives into product scope, user journeys, technical roadmaps, business rules, and implementation-ready engineering tickets.',
      'Collaborate directly with engineering leads and developers on API contracts, entity-relationship models, system constraints, dependencies, and delivery blockers.',
      'Maintain agile delivery visibility, sprint priorities, and milestones across Jira and ClickUp.',
      'Conduct rigorous design-to-build reviews against Figma, performing staging QA, defect triage, regression matrices, and release validation.',
      'Coach junior product managers on requirements breakdown, engineering ticket structure, developer follow-up discipline, and dependency tracking.'
    ],
    tools: [
      'Jira',
      'ClickUp',
      'Postman',
      'Swagger',
      'Figma',
      'Amplitude',
      'React Native',
      'Next.js',
      'Sanity'
    ],
    workstreams: [
      {
        title: 'StoryTime for Kids',
        type: 'Mobile Reading Application (Ages 1–12)',
        summary:
          'Led end-to-end product delivery from initial concept through mobile application store deployment across iOS and Android.',
        contributions: [
          'Owned delivery across a 60+ contributor cross-functional organisation spanning mobile, frontend, backend, QA, DevOps, data, marketing, and operations.',
          'Defined user flows, MVP scope, product requirements, edge-case handling, and acceptance criteria.',
          'Translated requirements into engineering tickets and collaborated directly with engineers on API contracts and backend readiness.',
          'Conducted design-to-build reviews against Figma, identifying UX gaps and implementation discrepancies.',
          'Coordinated cross-platform QA, regression testing, defect triage, and release validation across iOS and Android.',
          'Introduced Jira to improve team delivery visibility, ownership, dependencies, and sprint tracking.',
          'Supported Google Play and Apple App Store submissions, marketing copy, and an automated feedback pipeline.',
          'Produced a technical SEO audit and implementation guide to support web discoverability.'
        ],
        tools: ['React Native', 'Next.js', 'Sanity', 'Amplitude', 'Jira', 'Postman', 'Figma']
      },
      {
        title: 'Legal WatchDog',
        type: 'Enterprise Regulatory Monitoring Platform',
        summary:
          'Structured enterprise product discovery and technical requirements for an AI-powered regulatory intelligence platform monitoring policy and compliance changes across jurisdictions.',
        contributions: [
          'Defined functional requirements for organisations, projects, and multi-jurisdiction monitoring.',
          'Specified source discovery and management workflows across webpages, documents, and external APIs.',
          'Engineered requirements for scheduled and manual source checks, revision history tracking, and change detection.',
          'Specified AI-generated regulatory summaries with confidence indicators and human review workflows.',
          'Defined automated and manual ticket creation, notification systems, role-based access control (RBAC), and external specialist invitations.',
          'Scoped API access and enterprise billing requirements.'
        ],
        tools: ['PRD / FRD', 'RBAC Specifications', 'API Contracts', 'Figma', 'ClickUp']
      },
      {
        title: 'EnergyIQ',
        type: 'Solar Energy Monitoring for Nigerian SMEs',
        summary:
          'Led product discovery and user research to evaluate solar generation and battery monitoring needs for small businesses.',
        contributions: [
          'Conducted discovery interviews with 11 commercial users across active solar installations.',
          'Uncovered a critical compatibility gap between initial monitoring assumptions and inverter setups in the field.',
          'Challenged the initial pure-software approach and proposed an adopted hybrid hardware-software architecture.',
          'Specified requirements covering generation tracking, battery health, estimated naira savings, WhatsApp alerts, and a conversational assistant in English and Pidgin.',
          'Guided the product through MVP development phases (public launch pending).'
        ],
        tools: ['Field User Research', 'Feasibility Assessment', 'Functional Specs', 'WhatsApp API Specs']
      },
      {
        title: 'Synaptra',
        type: 'Proposed VR-Based Cognitive Intervention Platform',
        summary:
          'Authored the initial concept PRD and investor pitch deck for clinician-supported, personalised cognitive training for adults with mild cognitive impairment (MCI).',
        contributions: [
          'Defined the initial product concept, proposed MVP scope, and patient safety criteria.',
          'Specified the Digital Neuro Fingerprint concept derived from behavioural telemetry (eye movement, hand dynamics, response latency, and error patterns).',
          'Structured requirements for an adaptive 12-week cognitive training programme covering episodic memory, executive function, processing speed, and visuospatial tasks.',
          'Formulated clinician portal workflows, simulator-sickness checks, automated pause controls, and longitudinal progress reports.',
          'Proposed initial technical architecture combining Unity, Meta XR APIs, Next.js clinician portal, PostgreSQL, and Python-based AI services.'
        ],
        tools: ['Concept PRD', 'Investor Deck', 'System Architecture', 'Clinical Safety Protocols']
      }
    ]
  },
  {
    company: 'Table4Thirteen',
    role: 'Product Manager & Project Manager',
    period: 'December 2024 – May 2025',
    arrangement: 'Contract',
    location: 'Nigeria / UK (London & Manchester)',
    summary:
      'Owned product and operational project execution from ideation through launch for an invitation-only social and membership club built around curated dining and founder networking with a signature 13-seat format.',
    responsibilities: [
      'Translated the luxury membership concept into product requirements, website specifications, launch roadmaps, and repeatable operating workflows.',
      'Recruited and managed developers responsible for building the brand website and member intake workflows.',
      'Recruited and coordinated creative contributors, including videographers, photographers, and content creators.',
      'Created standard operating procedures (SOPs), operational playbooks, member tracking systems, and booking procedures.',
      'Coordinated multi-city vendor logistics, event staging, creative teams, and stakeholders across Nigeria, London, and Manchester.',
      'Supported business development, research, partnership alignment, pitch presentations, and fundraising coordination.'
    ],
    tools: [
      'Jira',
      'ClickUp',
      'Product Specifications',
      'Operational SOPs',
      'Web Workflows',
      'Google Workspace',
      'Vendor Coordination'
    ],
    outcomes: [
      'Coordinated 12 curated dining and networking events across international locations.',
      'Generated more than 180 qualified member leads.',
      'Contributed to a 28% booking rate on curated events.',
      'Built and coordinated an active network of 15+ vendors and creative professionals.',
      'Supported a £5,000 seed raise for early platform and experience expansion.'
    ]
  },
  {
    company: 'Ahonsi & Co. Consulting',
    role: 'Business Analyst / Business Process Analyst',
    period: 'June 2024 – June 2025',
    arrangement: 'Remote contract',
    location: 'United Kingdom (Client Engagements)',
    summary:
      'Delivered consulting business analysis and process improvement across UK social housing, property management, legal services, HR, and utilities.',
    responsibilities: [
      'Analysed stakeholder interviews, meetings, legacy spreadsheets, and operational records to identify process bottlenecks and control failures.',
      'Constructed As-Is workflow maps, identified regulatory compliance and data integrity gaps, and engineered audit-ready To-Be processes.',
      'Prepared comprehensive Business Requirements Documents (BRDs), Standard Operating Procedures (SOPs), and RACI governance matrices.',
      'Presented findings, gap analysis, and process recommendations directly to the consulting firm owner for executive review.',
      'Used SQL and Python for data retrieval, record extraction, reconciliation, and database preparation.',
      'Extracted operational data from unstructured forms, multi-tab workbooks, and PDFs, reconciling records into structured Excel repositories.',
      'Collaborated closely with the lead data engineer on extraction and cleaning protocols (data pipeline architecture owned by firm leadership).'
    ],
    tools: [
      'Jira',
      'ClickUp',
      'SQL',
      'Python',
      'Excel (Advanced Reconciliation)',
      'BPMN 2.0 Process Mapping',
      'BRD / SOP Authoring',
      'RACI Matrices'
    ],
    workstreams: [
      {
        title: 'UK Council Garage Asset Reconciliation',
        type: 'Selected Case Study · Municipal Asset Audit',
        summary:
          'Investigated a municipal portfolio of approximately 1,900 garage assets that lacked an accurate view for 4–5 years.',
        contributions: [
          'Identified and evidenced a 37% misclassification rate (vacant vs. let vs. void vs. structural disrepair).',
          'Analysed inconsistent and incomplete records across Housing ERP and Finance ledgers.',
          'Authored an enterprise BRD, reconciliation protocol, field inspection SOPs, and future-state process maps.',
          'Helped establish reliable asset visibility and inter-departmental accountability across Finance, Estate Management, and Maintenance.'
        ]
      },
      {
        title: 'Statutory Leasehold Enfranchisement Process',
        type: 'Selected Case Study · Legal Process Engineering',
        summary:
          'Mapped complex statutory leasehold enfranchisement procedures for property law casework.',
        contributions: [
          'Deconstructed a process involving 12 statutory deadlines, 4 dispute pathways, and 7+ distinct stakeholder groups.',
          'Documented operational responsibilities, RACI assignments, statutory legal notice templates, and escalation protocols.'
        ]
      },
      {
        title: 'Multi-Domain Housing & Utility Operations',
        type: 'Process Analysis Across Housing & Energy Workflows',
        summary:
          'Supported operational process mapping and governance design across damp and mould response, former tenant arrears, housing compensation, Right to Buy, tenancy setup, void property turnaround, and HR joiner-mover-leaver workflows in a gas-network context.',
        contributions: [
          'Standardised intake, verification, and statutory dispute protocols across public-sector housing cases.',
          'Structured employee onboarding and offboarding compliance workflows for utility network teams.'
        ]
      }
    ]
  },
  {
    company: 'Davetech Solutions',
    role: 'Junior Product Manager',
    period: 'September 2022 – November 2024',
    arrangement: 'Remote contract',
    summary:
      'Delivered software products for outsourced clients under senior management oversight. Owned assigned product definition from discovery through to MVP delivery across diverse client solutions.',
    responsibilities: [
      'Conducted market research and competitive benchmarking across diverse industry domains.',
      'Gathered and clarified client business requirements, translating them into PRDs, FRDs, and technical documentation.',
      'Produced wireframes, screen-level specifications, user journeys, and process maps.',
      'Authored user stories, acceptance criteria, and technical backlog tickets in Trello and project trackers.',
      'Coordinated developers and UI/UX designers, tracking sprint milestones and resolving delivery blockers.',
      'Compared implemented features against approved Figma designs and specification documents.',
      'Executed functional QA, identified defects, and supported quality validation through MVP delivery.',
      'Prepared stakeholder presentations, progress reports, and business case evaluations.'
    ],
    tools: [
      'Jira',
      'ClickUp',
      'Trello',
      'Google Workspace',
      'PRD / FRD Authoring',
      'Figma Wireframing',
      'Quality Assurance'
    ],
    workstreams: [
      {
        title: 'Multi-Product Client Engagements (All Delivered to MVP)',
        type: 'Client Portfolio Delivery',
        summary:
          'Delivered end-to-end product definition and MVP coordination for four client applications:',
        contributions: [
          'E-Commerce Product: Multi-vendor catalog, checkout workflows, and order tracking.',
          'Talent Marketplace: Platform connecting African professional talent with remote opportunities.',
          'Fitness Training Platform: Booking and scheduling platform for gym-goers to reserve personal trainers.',
          'Website Auditing Platform: Automated remediation tool covering web performance, SEO, accessibility, and design defects.'
        ]
      }
    ]
  },
  {
    company: 'Bess Gas',
    role: 'Operations / Business Analyst',
    period: 'July 2021 – August 2022',
    arrangement: 'On-site',
    location: 'Anambra, Nigeria',
    summary:
      'Managed operational records, inventory controls, sales reconciliations, purchasing records, and workflow documentation for an LPG equipment and gas-accessories business handling 200–500 units on high-volume days.',
    responsibilities: [
      'Reconciled stock transferred from the central warehouse to the main shop by auditing dispatch notes against physical counts received.',
      'Reconciled daily sales receipts against remaining inventory and updated operational records in coordination with accounting.',
      'Audited incoming supplier deliveries against purchase orders, waybills, and physical goods received.',
      'Tracked inventory, sales, orders, and transactions using Excel and business management systems including QuickBooks, SAP, and Odoo.',
      'Investigated inventory discrepancies, identified root causes (such as packing count errors), and introduced stricter reconciliation controls.',
      'Documented standard operating procedures (SOPs), wrote Business Requirements Documents (BRDs), and mapped workflows to eliminate redundant handoffs.',
      'Helped streamline fragmented documentation and reconciliation procedures, resolving waybill discrepancies, dispatch delays, and customer complaints.',
      'Supported customer-facing desk operations and wholesale order communications.'
    ],
    tools: [
      'Excel (Advanced Reconciliation)',
      'QuickBooks',
      'SAP',
      'Odoo',
      'SOP & BRD Documentation',
      'Inventory Control Systems'
    ]
  }
];
