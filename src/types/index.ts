export type ProjectCategory = 'PM' | 'BA' | 'Software Dev' | 'AI & Data';

export type ProjectStatus =
  | 'Live product'
  | 'Live demo'
  | 'In development'
  | 'In progress'
  | 'Case study'
  | 'Product assessment'
  | 'Research'
  | 'Presentation';

export interface ProjectSlide {
  title: string;
  notes: string;
  bullets?: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  summary: string;
  role: string;
  timeframe?: string;
  problem: string;
  approach: string[];
  decisions: string[];
  solution: string;
  evidence: {
    label: string;
    description: string;
  }[];
  outcomes: string[];
  reflections: string;
  coverImage?: string;
  liveUrl?: string;
  repositoryUrl?: string;
  caseStudyUrl?: string;
  presentationUrl?: string;
  slides?: ProjectSlide[];
  featured?: boolean;
  showStatusBadge?: boolean;
  showRoleOnCard?: boolean;
  accentVisual?: 'diagram' | 'workflow' | 'interface' | 'research' | 'code' | 'architecture';
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: {
    name: string;
    context?: string;
  }[];
}

export interface ToolCategory {
  id: string;
  name: string;
  description: string;
  tools: {
    name: string;
    purpose?: string;
  }[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  status: string;
  standing: string;
  cgpa?: string;
  details: string[];
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  verified: boolean;
  focus: string;
}

export interface TrainingEntry {
  program: string;
  provider: string;
  period: string;
  status: 'Completed' | 'In Progress' | 'Participated';
  description: string;
  credentialUrl?: string;
}

export interface AwardEntry {
  title: string;
  organization: string;
  period: string;
  category: string;
  description: string;
  verificationNote?: string;
}

export interface ResearchEntry {
  title: string;
  role: string;
  period: string;
  institutionOrContext: string;
  objective: string;
  methodology: string;
  currentStatus: string;
}

export interface TrajectoryMilestone {
  period: string;
  title: string;
  organization?: string;
  summary: string;
  learnings: string[];
}

export interface ExperienceSubItem {
  title: string;
  type: string;
  summary?: string;
  contributions: string[];
  tools?: string[];
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  arrangement?: string;
  location?: string;
  website?: string;
  summary: string;
  responsibilities: string[];
  tools?: string[];
  workstreams?: ExperienceSubItem[];
  outcomes?: string[];
  note?: string;
}

