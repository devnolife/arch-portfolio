export enum Page {
  HOME = 'home',
  ABOUT = 'about',
  PROJECTS = 'projects',
  CONTACT = 'contact',
  RESUME = 'resume'
}

export interface ExperienceItem {
  hash: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  name: string;
  institution: string;
  year: string;
  description: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  status: 'active' | 'expired' | 'permanent';
}

export interface FileItem {
  name: string;
  type: 'file' | 'folder';
  size?: string;
  date?: string;
  language?: string;
  description?: string;
  // New fields for detail view
  fullDescription?: string;
  features?: string[];
  tags?: string[];
  links?: {
    demo?: string;
    repo?: string;
  };
  version?: string;
  status?: 'In Progress' | 'Completed' | 'Archived' | 'Maintained';
}

export interface Skill {
  name: string;
  level: number;
  color: string;
}