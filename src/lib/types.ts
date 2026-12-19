export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  location: string;
  experienceYears: string;
  bio: string;
  pitch: string;
  avatarUrl: string;
  phone: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  availability: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  metrics: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  architecture: string;
  highlights: string[];
  techStack: string[];
  metrics: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "Frontend" | "Backend & DBs" | "AI Engineering" | "Security & DevOps";
  level: string;
  context: string;
}

export interface PortfolioData {
  source: "google-sheets" | "local-excel";
  profile: ProfileData;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillItem[];
}

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
}
