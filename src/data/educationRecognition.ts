import {
  EducationEntry,
  CertificationEntry,
  TrainingEntry,
  AwardEntry,
  ResearchEntry
} from '../types';

export const educationList: EducationEntry[] = [
  {
    degree: 'BSc Computer Science',
    institution: 'Lagos State University (LASU)',
    period: 'Expected August 2028',
    status: 'Part-time Programme · 400-Level',
    standing: 'First Class Honours Track',
    cgpa: '4.64 / 5.00',
    details: [
      'Core academic focus: Data structures, algorithm analysis, operating systems, relational database architecture, and discrete mathematics.'
    ]
  }
];

export const certificationsList: CertificationEntry[] = [
  {
    title: 'Microsoft AI Product Manager',
    issuer: 'Microsoft',
    date: '2024',
    verified: true,
    focus: 'AI product strategy, ethical AI principles, model lifecycle management, and prompt design integration.'
  },
  {
    title: 'IBM Product Manager & Business Analysis Professional',
    issuer: 'IBM',
    date: '2024',
    verified: true,
    focus: 'Agile requirements engineering, business process modeling, stakeholder elicitation, and backlog decomposition.'
  },
  {
    title: 'Asana Workflow Specialist',
    issuer: 'Asana',
    date: '2024',
    verified: true,
    focus: 'Enterprise workflow automation, cross-functional project tracking, and portfolio dependency management.'
  },
  {
    title: 'Coursera Professional Credentials',
    issuer: 'Coursera Verified',
    date: '2023 – 2024',
    verified: true,
    focus: 'Completed verified programs in business analysis, user experience design, and software development foundations.'
  }
];

export const trainingList: TrainingEntry[] = [
  {
    program: 'Frontend Engineering Diploma Program',
    provider: 'AltSchool Africa, School of Engineering',
    period: '2022 – 2023',
    status: 'Completed',
    description:
      'Rigorous, structured web engineering curriculum covering modern JavaScript (ES6+), React application architecture, DOM manipulation, state management, testing, and Git version control.',
    credentialUrl: 'https://altschoolafrica.com'
  },
  {
    program: 'Self-Directed Web & Software Engineering',
    provider: 'freeCodeCamp',
    period: 'Foundational',
    status: 'Completed',
    description:
      'Independent study covering Responsive Web Design, JavaScript Algorithms and Data Structures, and frontend libraries prior to formal academy enrollment.'
  },
  {
    program: 'HNG Internship Programmes (Product & Engineering)',
    provider: 'HNG Internship',
    period: '2024 – 2025',
    status: 'Completed',
    description:
      'High-velocity, multi-stage fast-tracked internship cohorts involving end-to-end product delivery, ticket breakdown, API contract validation, and cross-functional squad coordination under intense deadlines.'
  },
  {
    program: 'Data Analytics & Workflow Training',
    provider: 'DataraFlow',
    period: '2026',
    status: 'Completed',
    description:
      'Hands-on training in business data analysis, data cleaning workflows, metric tracking, and analytical reporting.'
  },
  {
    program: 'Quantitative Methods & Computational Foundations',
    provider: 'WorldQuant University',
    period: '2026',
    status: 'Completed',
    description:
      'Structured foundational exposure to scientific computing, quantitative problem solving, and analytical data models.'
  }
];

export const awardsList: AwardEntry[] = [
  {
    title: 'HNG i14 Awards & Recognition',
    organization: 'HNG Tech Network',
    period: '2024 – 2025',
    category: 'Product & Delivery Excellence',
    description:
      'Recognized for exceptional product management execution, comprehensive technical documentation, and cross-functional leadership throughout intensive multi-week cohort evaluations.'
  },
  {
    title: 'Cross-Functional Team Leadership Recognition',
    organization: 'Product & Engineering Cohorts',
    period: '2024 – 2025',
    category: 'Leadership',
    description:
      'Recognized for leading multidisciplinary squads comprising 8–14 product managers, UI/UX designers, and software engineers to on-time product releases with zero critical specification blockers.'
  },
  {
    title: 'First Class Academic Standing',
    organization: 'Lagos State University',
    period: '2024 – Present',
    category: 'Academic Distinction',
    description:
      'Maintained consistent First Class academic record (CGPA 4.64 / 5.00) in the Department of Computer Science across evaluated academic sessions.'
  }
];

export const researchList: ResearchEntry[] = [
  {
    title:
      'Evaluating the Robustness of Automated Brain MRI Segmentation Tools on Heterogeneous Clinical Data',
    role: 'Researcher',
    period: '2025 – Present',
    institutionOrContext: 'DataraFlow / Research Programme',
    objective:
      'Investigate the performance degradation and failure modes of standard automated neuroimaging segmentation tools (FreeSurfer, FastSurfer, nnU-Net) when applied to real-world, heterogeneous clinical MRI scans from diagnostic centers.',
    methodology:
      'Systematic empirical evaluation analyzing structural boundary consistency, skull-stripping failures, and tissue contrast sensitivity across scanner field strengths ranging from low-field 0.35T to 1.5T.',
    currentStatus:
      'Active investigation. Focused on empirical robustness characterization across diverse acquisition protocols.'
  }
];
