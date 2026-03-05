// lib/data.ts — TypeScript interfaces and static portfolio data

export interface SocialLink {
  name: string;
  url: string;
  icon: string; // Lucide-react icon name
}

export interface PersonalInfo {
  name: string;
  title: string;
  description: string;
  email: string;
  socialLinks: SocialLink[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  gridSpan?: {
    cols: number;
    rows: number;
  };
}

export interface Skill {
  name: string;
  icon: string; // Lucide-react icon name
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'tools' | 'other';
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

export const personalInfo: PersonalInfo = {
  name: 'Francisco Munive',
  title: 'Full-Stack Developer & UI Designer',
  description:
    'I craft performant web experiences with modern technologies. Passionate about clean code, intuitive interfaces, and pushing the boundaries of what the web can do.',
  email: 'hello@franciscomunive.dev',
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/FaRozz3', icon: 'Github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/farozz-n-8324a0313/', icon: 'Linkedin' },
    { name: 'Twitter', url: 'https://twitter.com/franciscomunive', icon: 'Twitter' },
  ],
};

export const navItems: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const projects: Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description:
      'A full-featured online store with real-time inventory, Stripe payments, and an admin dashboard built on Next.js and PostgreSQL.',
    image: '/images/projects/ecommerce.png',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    demoUrl: 'https://ecommerce-demo.alexrivera.dev',
    githubUrl: 'https://github.com/alexrivera/ecommerce-platform',
    gridSpan: { cols: 2, rows: 2 },
  },
  {
    id: 'ai-chat-app',
    title: 'AI Chat Application',
    description:
      'Real-time chat interface powered by OpenAI with streaming responses, conversation history, and markdown rendering.',
    image: '/images/projects/ai-chat.jpg',
    technologies: ['React', 'Node.js', 'OpenAI API', 'WebSockets'],
    demoUrl: 'https://ai-chat.alexrivera.dev',
    githubUrl: 'https://github.com/alexrivera/ai-chat',
    gridSpan: { cols: 1, rows: 1 },
  },
  {
    id: 'task-manager',
    title: 'Task Manager',
    description:
      'Drag-and-drop Kanban board with real-time collaboration, role-based access, and automated workflows.',
    image: '/images/projects/task-manager.jpg',
    technologies: ['React', 'Firebase', 'Framer Motion', 'Tailwind CSS'],
    demoUrl: 'https://tasks.alexrivera.dev',
    gridSpan: { cols: 1, rows: 2 },
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Dashboard',
    description:
      'Interactive weather visualization with 7-day forecasts, animated maps, and location-based alerts.',
    image: '/images/projects/weather.jpg',
    technologies: ['Next.js', 'D3.js', 'OpenWeather API', 'TypeScript'],
    githubUrl: 'https://github.com/alexrivera/weather-dashboard',
    gridSpan: { cols: 1, rows: 1 },
  },
];

export const skills: Skill[] = [
  { name: 'React', icon: 'Code2', level: 95, category: 'frontend' },
  { name: 'TypeScript', icon: 'FileCode2', level: 90, category: 'frontend' },
  { name: 'Next.js', icon: 'Globe', level: 88, category: 'frontend' },
  { name: 'Tailwind CSS', icon: 'Palette', level: 92, category: 'frontend' },
  { name: 'Node.js', icon: 'Server', level: 85, category: 'backend' },
  { name: 'PostgreSQL', icon: 'Database', level: 80, category: 'backend' },
  { name: 'Git', icon: 'GitBranch', level: 90, category: 'tools' },
  { name: 'Docker', icon: 'Container', level: 75, category: 'tools' },
  { name: 'Figma', icon: 'Figma', level: 82, category: 'other' },
];
