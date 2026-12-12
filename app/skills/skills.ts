import {
  Braces,
  Bot,
  CircuitBoard,
  Code2,
  Container,
  Server,
  type LucideIcon,
} from 'lucide-react'

export interface SkillCategory {
  title: string
  icon: LucideIcon
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Embedded & Systems',
    icon: CircuitBoard,
    skills: [
      'Embedded Linux',
      'Yocto / BitBake',
      'Device Tree',
    ],
  },
  {
    title: 'Languages',
    icon: Braces,
    skills: ['Rust', 'C++', 'TypeScript', 'Python', 'Java'],
  },
  {
    title: 'Backend & Data',
    icon: Server,
    skills: ['Axum', 'Actix', 'Tokio', 'SeaORM', 'PostgreSQL', 'Valkey/Redis'],
  },
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['Svelte', 'React', 'Next.js', 'Tailwind CSS', 'shadcn/ui'],
  },
  {
    title: 'AI-Assisted Development',
    icon: Bot,
    skills: [
      'Claude Code',
      'Agentic Workflows',
      'Context Engineering',
    ],
  },
  {
    title: 'DevOps & Infrastructure',
    icon: Container,
    skills: [
      'Linux',
      'Docker',
      'GitHub Actions',
      'Git',
      'Networking',
    ],
  },
]
