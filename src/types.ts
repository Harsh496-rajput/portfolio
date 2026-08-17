export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  category: 'Full Stack' | 'AI & Web' | 'Frontend' | 'Cloud & Systems';
  featured: boolean;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  features: string[];
  architecture?: string[];
  metrics?: { label: string; value: string }[];
}

export interface Skill {
  name: string;
  category: 'Programming' | 'Web Development' | 'Cloud & Tools';
  level: string; // e.g. "Proficient", "Advanced", "Intermediate"
  iconName: string;
  color: string;
  description?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  type: string; // "Internship", "Part-time", "Open Source"
  description: string;
  bullets: string[];
  technologies: string[];
}

export interface Certification {
  id: string;
  title: string;
  organization: string;
  date: string;
  credentialId: string;
  credentialUrl: string;
  badgeColor: string;
  skills: string[];
  icon: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  duration: string;
  score: string;
  location: string;
  coursework: string[];
  highlights: string[];
}

export interface ProfileData {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  careerObjective: string;
  philosophy: string;
  enjoyBuilding: string;
  email: string;
  phone: string;
  location: string;
  university: string;
  github: string;
  linkedin: string;
  avatarUrl: string;
  availableForWork: boolean;
  statusBadge: string;
}
