import type { Project, Skill, Experience } from '@/types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'AI-Powered Analytics Dashboard',
    description:
      'A real-time analytics platform with ML-driven insights, interactive charts, and automated reporting for enterprise clients.',
    tags: ['React', 'TypeScript', 'Python', 'TensorFlow', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'E-Commerce Microservices Platform',
    description:
      'Scalable e-commerce solution built with microservices architecture, handling 100k+ daily transactions with 99.9% uptime.',
    tags: ['Node.js', 'Docker', 'Kubernetes', 'Redis', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Real-Time Collaboration Suite',
    description:
      'A productivity tool enabling real-time document editing, video conferencing, and project management for remote teams.',
    tags: ['React', 'WebSockets', 'WebRTC', 'Node.js', 'PostgreSQL'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 4,
    title: 'Open-Source UI Component Library',
    description:
      'A comprehensive, accessible React component library with 80+ components, used by 5000+ developers worldwide.',
    tags: ['React', 'TypeScript', 'Storybook', 'CSS Modules'],
    githubUrl: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'Blockchain Voting System',
    description:
      'A transparent, tamper-proof voting platform leveraging Ethereum smart contracts for secure digital elections.',
    tags: ['Solidity', 'Ethereum', 'React', 'Web3.js'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: 6,
    title: 'DevOps Automation Toolkit',
    description:
      'CLI tool automating CI/CD pipelines, infrastructure provisioning, and monitoring across multi-cloud environments.',
    tags: ['Go', 'Terraform', 'AWS', 'GCP', 'GitHub Actions'],
    githubUrl: '#',
    featured: false,
  },
];

export const skills: Skill[] = [
  { name: 'React', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Frontend' },
  { name: 'Next.js', level: 85, category: 'Frontend' },
  { name: 'CSS / Sass', level: 88, category: 'Frontend' },
  { name: 'Node.js', level: 88, category: 'Backend' },
  { name: 'Python', level: 82, category: 'Backend' },
  { name: 'Go', level: 70, category: 'Backend' },
  { name: 'PostgreSQL', level: 85, category: 'Backend' },
  { name: 'Docker', level: 83, category: 'DevOps' },
  { name: 'Kubernetes', level: 75, category: 'DevOps' },
  { name: 'AWS', level: 78, category: 'DevOps' },
  { name: 'CI/CD', level: 80, category: 'DevOps' },
];

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Senior Full-Stack Engineer',
    company: 'TechVentures Inc.',
    period: '2022 — Present',
    description:
      'Leading development of next-gen SaaS products serving 500k+ users. Architecting scalable solutions and mentoring a team of 6 engineers.',
    highlights: [
      'Reduced API latency by 60% through caching strategies',
      'Launched 3 major product features, increasing revenue by 40%',
      'Established engineering best practices adopted company-wide',
    ],
  },
  {
    id: 2,
    role: 'Full-Stack Developer',
    company: 'DigitalCraft Agency',
    period: '2020 — 2022',
    description:
      'Delivered custom web applications for 20+ clients across fintech, healthcare, and e-commerce verticals.',
    highlights: [
      'Built real-time trading dashboard used by 10k+ traders',
      'Integrated payment systems processing $2M+ monthly',
      'Achieved 98% client satisfaction rating',
    ],
  },
  {
    id: 3,
    role: 'Frontend Developer',
    company: 'StartupXYZ',
    period: '2018 — 2020',
    description:
      'Core contributor to consumer-facing React applications. Implemented accessibility standards and performance optimizations.',
    highlights: [
      'Improved Lighthouse score from 52 to 96',
      'Built reusable component library used across 5 products',
      'Reduced bundle size by 45% via code splitting',
    ],
  },
];

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
