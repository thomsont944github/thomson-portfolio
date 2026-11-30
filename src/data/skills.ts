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
    color: '#3b82f6',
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
    color: '#22d3ee',
    icon: 'layout',
    description: 'Responsive, component-based user interfaces.',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    title: 'Database',
    color: '#10b981',
    icon: 'database',
    description: 'Relational data modelling, queries and administration.',
    skills: ['Microsoft SQL Server', 'PostgreSQL', 'MySQL', 'Stored Procedures', 'Triggers'],
  },
  {
    title: 'Cloud & DevOps',
    color: '#60a5fa',
    icon: 'cloud',
    description: 'Cloud platforms, containers and source control.',
    skills: ['Microsoft Azure', 'Docker', 'Git', 'GitHub', 'Bitbucket', 'PowerShell'],
  },
  {
    title: 'Integration & Automation',
    color: '#2dd4bf',
    icon: 'workflow',
    description: 'Connecting business systems through APIs and workflows.',
    skills: ['Power Automate', 'Power Apps', 'Boomi', 'OAuth 2.0', 'Postman', 'REST API Integrations'],
  },
  {
    title: 'AI & Agentic AI',
    color: '#818cf8',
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
    color: '#64748b',
    icon: 'wrench',
    description: 'Day-to-day engineering tools and delivery practices.',
    skills: ['Visual Studio', 'VS Code', 'Rider', 'PhpStorm', 'Jira', 'Confluence', 'Agile/Scrum'],
  },
]
