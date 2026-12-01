/**
 * Technical skills grouped by category.
 * `icon` must match a key in the ICONS map inside src/components/Skills.tsx.
 */

export type SkillCategory = {
  title: string
  icon: 'server' | 'layout' | 'database' | 'cloud' | 'workflow' | 'brain' | 'wrench'
  description: string
  /** Category colour used for accents (hex). */
  color: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Backend Development',
    color: '#f58f7c',
    icon: 'server',
    description: 'Enterprise services and APIs on the .NET platform.',
    skills: [
      'C#',
      'ASP.NET Core',
      '.NET Core',
      'ASP.NET MVC',
      'ASP.NET Core Web API',
      'Entity Framework Core',
      'ADO.NET',
      'REST APIs',
      'Microservices',
      'Async/Await',
    ],
  },
  {
    title: 'Frontend Development',
    color: '#f2c4ce',
    icon: 'layout',
    description: 'Responsive, component-based user interfaces.',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    title: 'Database',
    color: '#a3a2a6',
    icon: 'database',
    description: 'Relational data modelling, queries and administration.',
    skills: ['Microsoft SQL Server', 'PostgreSQL', 'MySQL', 'Stored Procedures', 'Triggers'],
  },
  {
    title: 'Cloud & DevOps',
    color: '#d6d6d6',
    icon: 'cloud',
    description: 'Cloud platforms, containers and source control.',
    skills: ['Microsoft Azure', 'Docker', 'Git', 'GitHub', 'Bitbucket', 'PowerShell'],
  },
  {
    title: 'Integration & Automation',
    color: '#c0503b',
    icon: 'workflow',
    description: 'Connecting business systems through APIs and workflows.',
    skills: ['Power Automate', 'Power Apps', 'Boomi', 'OAuth 2.0', 'Postman', 'REST API Integrations'],
  },
  {
    title: 'AI & Agentic AI',
    color: '#ffffff',
    icon: 'brain',
    description: 'LLM-powered agents with structured, validated outputs.',
    skills: [
      'Claude (Anthropic)',
      'Claude Code',
      'Boomi AgentStudio',
      'Boomi Companion',
      'Prompt Engineering',
      'Structured JSON Outputs',
    ],
  },
  {
    title: 'Tools & Practices',
    color: '#7e7d82',
    icon: 'wrench',
    description: 'Day-to-day engineering tools and delivery practices.',
    skills: ['Visual Studio', 'VS Code', 'Rider', 'PhpStorm', 'Jira', 'Confluence', 'Agile/Scrum'],
  },
]
