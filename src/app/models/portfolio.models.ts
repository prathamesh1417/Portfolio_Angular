/** Typed content models. All page content comes from src/app/data/portfolio.data.ts. */

export interface SocialLink {
  label: string;
  url: string;
  display: string;
}

export interface Profile {
  fullName: string;
  shortName: string;
  designation: string;
  headline: string;
  intro: string;
  location: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  noticePeriod: string;
  experienceLabel: string;
  lookingFor: string;
  resumeFile: string;
  resumeFileName: string;
  photo: string;
  /** Public address of the deployed site, used for canonical and Open Graph URLs. */
  siteUrl: string;
  /** Optional form service URL (e.g. Formspree). Empty means the form hands off to the visitor's email app. */
  contactFormEndpoint: string;
  specializations: string[];
}

/** Somewhere a skill was actually used: a job, a project or training. */
export interface Source {
  label: string;
  route: string;
}

export type SkillCategory =
  | 'Languages'
  | 'Backend'
  | 'Frontend and mobile'
  | 'Databases'
  | 'APIs and security'
  | 'Cloud and DevOps'
  | 'Testing and debugging';

export interface Skill {
  name: string;
  badge: string;
  category: SkillCategory;
  description: string;
  /** Keys into `sources`. Empty means the skill is listed on the resume but not tied to a described job or project. */
  usedIn: string[];
  core?: boolean;
}

export interface CaseNote {
  problem: string;
  approach: string;
  result: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  type: 'Full-time' | 'Internship';
  start: string;
  end: string;
  domain: string;
  summary: string;
  highlights: string[];
  caseNotes: CaseNote[];
  tech: string[];
  projectSlugs: string[];
}

export type ProjectCategory = 'Container Maintenance and Repair' | 'Yard Management' | 'Enterprise ERP';

export interface Challenge {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  domain: string;
  context: string;
  featured: boolean;
  summary: string;
  overview: string;
  problem: string;
  objectives: string[];
  architecture?: string;
  tech: string[];
  responsibilities: string[];
  features: string[];
  challenges: Challenge[];
  results: string[];
}

export interface Achievement {
  metric?: string;
  metricLabel?: string;
  title: string;
  problem: string;
  approach: string;
  result: string;
  sourceKey: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  score: string;
}

export interface Certification {
  name: string;
  issuer: string;
  code: string;
}

export interface Training {
  name: string;
  provider: string;
  start: string;
  end: string;
  description: string;
  topics: string[];
}

export interface NavItem {
  label: string;
  path: string;
}
