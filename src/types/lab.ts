export type WindowId =
  | "welcome"
  | "now"
  | "projects"
  | "about"
  | "notes"
  | "contact"
  | "archive"
  | "manifesto"
  | "music"
  | "projectDetail";

export interface MockProject {
  id: string;
  code: string;
  title: string;
  category: string;
  year: string;
  status: "SHIPPED" | "IN PROGRESS" | "PROTOTYPE" | "SHELVED";
  progress: number;
  accent: string;
  role: string;
  summary: string;
  details: string[];
  stack: string[];
  honestNote: string;
  lesson: string;
  url?: string;
  github?: string;
  instagram?: string;
  image?: string;
  artwork: "feverpitch" | "monograph" | "phuthana" | "zeza" | "flow";
}

export interface FieldNote {
  id: string;
  date: string;
  title: string;
  body: string;
  tag: string;
  custom?: boolean;
}

export interface NowState {
  updatedAt: string;
  status: string;
  rows: { label: string; value: string }[];
}

export interface SavedMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface WindowState {
  open: boolean;
  minimized: boolean;
  x: number;
  y: number;
  w: number;
  h?: number;
  z: number;
}

export interface NavItem {
  id: WindowId;
  code: string;
  label: string;
}
