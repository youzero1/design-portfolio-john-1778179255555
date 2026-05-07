export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

export type Experience = {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
};

export type NavItem = {
  label: string;
  href: string;
};
