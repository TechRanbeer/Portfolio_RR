export enum ProjectCategory {
  AUTOMOTIVE_CAD = 'Automotive & CAD',
  EMBEDDED_TELEMETRY = 'Embedded & Telemetry',
  ROBOTICS_VISION = 'Robotics & Vision',
  LINUX_SYSTEMS = 'Linux & Systems',
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface TechnicalSection {
  heading: string;
  body: string;
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
  equationLines?: string[];
}

export interface PipelineStep {
  label: string;
  detail?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  year: string;
  role: string;
  summary: string;
  featured: boolean;
  thumbnail: string;
  thumbnailAlt: string;
  images: ProjectImage[];
  outcomeLine?: string;
  objective: string;
  specs: SpecRow[];
  pipeline?: {
    title: string;
    steps: PipelineStep[];
  };
  sections: TechnicalSection[];
  limitations: string[];
  tools: string[];
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  details: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  detail: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  fullName: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  resumePdfPath: string;
  portfolioPdfPath: string;
  summary: string;
  keyFacts: { value: string; label: string; context: string }[];
  education: EducationItem[];
  experience: ExperienceItem[];
  skillGroups: SkillGroup[];
  training: {
    title: string;
    provider: string;
    date: string;
    topics: string;
  };
  credentials: CredentialItem[];
}