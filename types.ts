export enum Page {
  HOME = 'home',
  ABOUT = 'about',
  PROJECTS = 'projects',
  CONTACT = 'contact',
  EDITOR = 'editor'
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