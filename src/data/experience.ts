/**
 * Professional experience timeline.
 * Each role can contain one or more projects. `projectSlug` links a project to its case-study page.
 */

export type ExperienceProject = {
  name: string
  period?: string
  projectSlug?: string
  summary?: string
  points: string[]
  tech: string[]
}

export type Experience = {
  company: string
  role: string
  period: string
  current?: boolean
  /** 2–3 short, scannable highlights shown on the homepage timeline. */
  highlights: string[]
  /** Key technologies shown on the timeline. */
  stack: string[]
  summary?: string
  points?: string[]
  tech?: string[]
  projects: ExperienceProject[]
}

export const experiences: Experience[] = [
  {
    company: 'TAOS Digital Pvt Ltd',
    role: 'Cloud Engineer (Full Stack)',
    period: 'Sep 2025 – Present',
    current: true,
    highlights: [
      "Built core insulin dosing modules for Glytec's FDA-cleared Glucommander platform (400+ US hospitals).",
      'Built Coupa integrations into QuickBooks Online (Power Automate) and Dynamics 365 Business Central (Boomi).',
      'Built a Claude Sonnet 4.5 invoice extraction agent in Boomi AgentStudio with human review below 0.85 confidence.',
    ],
    stack: ['C#', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Power Automate', 'Boomi', 'Claude'],
    projects: [
      {
        name: 'Key Project: Glytec, USA – Insulin Dosing Platform',
        period: 'September 2025 – April 2026',
        projectSlug: 'glytec-glucommander',
        summary:
          "Contributed to Glucommander, Glytec's FDA-cleared clinical decision support software used by 400+ US hospitals.",
        points: [
          'Built core insulin dosing modules for Glucommander, including basal dosing, IV and SubQ transitions, and QD/BID schedules.',
          'Contributed to workflows supporting transitions from ICU insulin drips to daily injections.',
          'Designed Entity Framework Core data models.',
          'Implemented audit history for dose changes and clinician actions to support FDA traceability.',
          'Improved API performance and reliability using asynchronous methods, centralised error handling, validation and logging.',
          'Delivered features in Agile sprints using Jira, Bitbucket pull requests and Confluence documentation.',
        ],
        tech: ['C#', 'ASP.NET Core Web API', 'Entity Framework Core', 'PHP', 'SQL Server', 'Docker', 'Bitbucket', 'Jira'],
      },
      {
        name: 'Coupa to QuickBooks Online Integration',
        projectSlug: 'coupa-quickbooks-online',
        points: [
          'Developed Power Automate flows triggered from Power Apps.',
          'Integrated Coupa invoice and expense report payments into QuickBooks Online as bill payments.',
          'Implemented OAuth authentication and REST API integrations.',
          'Implemented validation, duplicate prevention and email notifications for failures.',
        ],
        tech: ['Power Automate', 'Power Apps', 'Coupa API', 'QuickBooks Online API', 'REST', 'OAuth', 'JSON'],
      },
      {
        name: 'Boomi Integration & AI Agent',
        projectSlug: 'ai-invoice-extraction-agent',
        points: [
          'Built a Boomi process to synchronise Coupa Pay vendor payments into Microsoft Dynamics 365 Business Central as draft payment lines, with exported-status updates in Coupa.',
          'Developed an AI invoice extraction agent in Boomi AgentStudio using Claude Sonnet 4.5 for PDF and scanned invoices.',
          'Implemented structured JSON input/output schemas and confidence-based processing: automatic approval at 0.85+ confidence, human review below that threshold.',
          'Used Claude Code and Boomi Companion plugins to build, package and deploy agents and integration processes through Boomi APIs, and connected agents to integrations using the Boomi Agent Step.',
        ],
        tech: ['Boomi', 'AgentStudio', 'Claude Sonnet 4.5', 'Claude Code', 'REST APIs', 'JSON'],
      },
    ],
  },
  {
    company: 'Nexturn',
    role: 'Cloud Full Stack Engineer',
    period: 'May 2022 – Aug 2025',
    highlights: [
      'Built REST APIs with .NET Core, ASP.NET MVC and Web API, and front ends with React.',
      'Wrote SQL Server queries, stored procedures and triggers; administered SQL Server (Always On, clustering, migrations).',
      'Delivered for health insurance, banking and travel clients.',
    ],
    stack: ['.NET Core', 'ASP.NET MVC', 'Web API', 'React', 'SQL Server', 'MySQL'],
    points: [
      'Developed REST APIs using .NET Core, ASP.NET MVC and Web API.',
      'Developed frontend applications using React, JavaScript, HTML5, CSS3 and Bootstrap.',
      'Wrote SQL queries, stored procedures and triggers in SQL Server.',
      'Used Git for version control throughout the software development lifecycle.',
    ],
    tech: ['.NET Core', 'ASP.NET MVC', 'Web API', 'React', 'JavaScript', 'SQL Server', 'Git'],
    projects: [
      {
        name: 'FHPL Health Insurance (Apollo)',
        projectSlug: 'fhpl-health-insurance',
        points: ['Claims management', 'Revenue and expense management', 'Profit and loss system'],
        tech: ['MySQL'],
      },
      {
        name: 'Core Banking Migration',
        projectSlug: 'core-banking-migration',
        points: ['Customer profiles', 'Online applications', 'Authentication services', 'Session services'],
        tech: [],
      },
      {
        name: 'MakeMyTrip',
        projectSlug: 'makemytrip',
        points: ['Web API development', 'Hotel, bus and flight booking systems'],
        tech: ['Web API', 'Microsoft SQL Server'],
      },
      {
        name: 'OTIS',
        projectSlug: 'otis',
        points: ['SQL Server administration', 'Always On availability', 'Clustering', 'Database migrations'],
        tech: ['SQL Server'],
      },
    ],
  },
]
