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
    institution: 'Lagos State University',
    period: '2024 – 2028 (Expected)',
    status: 'In Progress · Part-time Programme',
    standing: 'First Class Track',
    cgpa: '4.64 / 5.00',
    details: [
      'Core focus: Data structures, algorithm analysis, operating systems, relational database architecture, and discrete mathematics.',
      'Maintaining First Class academic standing across semesters with verified 4.64/5.00 cumulative grade point average.',
      'Active undergraduate research into automated medical image segmentation robustness and computational methods.'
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
  },
  {
    title: 'DataCamp Analytics & SQL Credentials',
    issuer: 'DataCamp',
    date: '2023 – 2024',
    verified: true,
    focus: 'Relational database querying, SQL joins, aggregate reporting, and structured data manipulation.'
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
    period: '2024',
    status: 'Completed',
    description:
      'Hands-on training in business data analysis, data cleaning workflows, metric tracking, and analytical reporting.'
  },
  {
    program: 'Quantitative Methods & Computational Foundations',
    provider: 'WorldQuant University',
    period: '2024',
    status: 'Participated',
    description:
      'Selective foundational exposure to scientific computing, quantitative problem solving, and analytical data models.'
  }
];

export const awardsList: AwardEntry[] = [
  {
    title: 'HNG i14 Awards & Recognition',
    organization: 'HNG Tech Network',
    period: '2024 – 2025',
    category: 'Product & Delivery Excellence',
    description:
      'Recognized for exceptional product management execution, comprehensive technical documentation, and cross-functional leadership throughout intensive multi-week cohort evaluations.',
    verificationNote: 'Verified across HNG i14 cohort evaluation announcements'
  },
  {
    title: 'Cross-Functional Team Leadership Recognition',
    organization: 'Product & Engineering Cohorts',
    period: '2024 – 2025',
    category: 'Leadership',
    description:
      'Recognized for leading multidisciplinary squads comprising 8–14 product managers, UI/UX designers, and software engineers to on-time product releases with zero critical specification blockers.',
    verificationNote: 'Based on verified squad delivery performance'
  },
  {
    title: 'First Class Academic Standing',
    organization: 'Lagos State University',
    period: '2024 – Present',
    category: 'Academic Distinction',
    description:
      'Maintained consistent First Class academic record (CGPA 4.64 / 5.00) in the Department of Computer Science across all evaluated academic sessions.',
    verificationNote: 'Verified university academic transcript standing'
  }
];

export const researchList: ResearchEntry[] = [
  {
    title:
      'Evaluating the Robustness of Automated Brain MRI Segmentation Tools on Heterogeneous Nigerian Clinical Data',
    role: 'Undergraduate Researcher',
    period: '2025 – Present',
    institutionOrContext: 'Lagos State University / Clinical Imaging Collaboration',
    objective:
      'Investigate the performance degradation and failure modes of standard automated neuroimaging segmentation tools (FreeSurfer, FastSurfer, nnU-Net) when applied to real-world, heterogeneous clinical MRI scans from Nigerian diagnostic centers.',
    methodology:
      'Systematic empirical evaluation analyzing structural boundary consistency, skull-stripping failures, and tissue contrast sensitivity across scanner field strengths ranging from low-field 0.35T to 1.5T.',
    currentStatus:
      'Active investigation. Focused on empirical robustness characterization without unsubstantiated clinical certification claims.'
  }
];
