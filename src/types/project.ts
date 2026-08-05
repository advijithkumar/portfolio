export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "archived";

export type ProjectCategory =
  | "software"
  | "ai-ml"
  | "systems"
  | "hardware"
  | "web"
  | "mobile";

export interface Project {
  slug: string;

  title: string;

  shortDescription: string;

  description: string;

  status: ProjectStatus;

  category: ProjectCategory;

  featured: boolean;

  year: number;

  technologies: string[];

  image?: string;

  github?: string;

  liveUrl?: string;

  caseStudy?: string;
}   