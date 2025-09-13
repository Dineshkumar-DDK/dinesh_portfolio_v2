export interface Project {
  title: string;
  description: string;
  image: string; 
  link?: string; 
  tags?: string[]; 
}

export interface Certification {
  image: string;
  text: string;
}

export interface EducationItem {
  title: string;
  subtitle?: string;
  details?: string;
}

export interface ContactItem {
  label: string;
  href: string;
  ariaLabel?: string;
  openInNewTab?: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  location?: string;
  startDate?: string;
  endDate?: string | null; 
  bullets: string[]; 
  tech?: string[]; 
}