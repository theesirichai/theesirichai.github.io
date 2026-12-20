export type AppThemeId = "carbon" | "newsprint";

export interface HomeData {
  id: string;
  title: string;
  intro: string;
  photo: string;
  sidebarName: string;
  sidebarBio: string;
  fbUrl: string;
  ghUrl: string;
  igUrl: string;
  ytUrl: string;
  githubUsername?: string;
  contactEmail?: string;
  order: number;
}

export interface AboutData {
  id: string;
  intro: string;
  education: string;
  techStack: string;
  hobbies: string;
  images: string[];
  order: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  link: string;
  github: string;
  image: string;
  progress: number;
  order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  timestamp: number;
  isRead?: boolean;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
}

export interface GitHubDataCache {
  publicRepos: number;
  totalStars: number;
  repos: GitHubRepoSummary[];
  timestamp: number;
}
