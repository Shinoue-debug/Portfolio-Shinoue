export type ProjectStatus = 'completed' | 'in_progress' | 'experimental';

export interface Profile {
  name: string;
  title: string | null;
  tagline: string | null;
  bio: string | null;
  goals: string | null;
  photo_url: string | null;
  email: string | null;
  whatsapp: string | null;
  github_url: string | null;
  linkedin_url: string | null;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  summary: string;
  problem: string | null;
  solution: string | null;
  features: string[];
  category: string;
  status: ProjectStatus;
  technologies: string[];
  cover_url: string | null;
  screenshots: string[];
  repo_url: string | null;
  demo_url: string | null;
}

export interface SkillCategory {
  id: number;
  name: string;
  skills: { id: number; name: string }[];
}

export interface Experience {
  id: number;
  type: 'education' | 'work' | 'personal';
  title: string;
  organization: string | null;
  period: string | null;
  description: string | null;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  content?: string;
  category: string | null;
  tags: string[];
  cover_url: string | null;
  published_at: string | null;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ApiEnvelope<T> {
  data: T;
}
