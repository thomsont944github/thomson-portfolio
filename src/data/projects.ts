/**
 * Featured projects and case studies.
 *
 * To add a project: copy one object, give it a unique `slug` (used in the URL /projects/<slug>),
 * and fill in the fields. Keep content factual – no confidential client details, data or code.
 * `flow` is an optional, generic illustrative diagram (left-to-right steps) shown on the case-study page.
 */

export type ProjectCategory = 'Full Stack .NET' | 'Integration & Automation' | 'Agentic AI' | 'Database'

export const projectCategories: ProjectCategory[] = [
  'Full Stack .NET',
  'Integration & Automation',
  'Agentic AI',
  'Database',
]

export type Project = {
  slug: string
  title: string
  subtitle: string
  company: 'TAOS Digital' | 'Nexturn'
  period?: string
  domain: string
  categories: ProjectCategory[]
  featured?: boolean
  /** One short line for the project gallery card. */
  tagline: string
  summary: string
  overview: string[]
  problem: string
  contribution: string[]
  implementation: string[]
  challenges: string[]
  outcome?: string
  tech: string[]
  flow?: string[]
  note?: string
}

export const projects: Project[] = [
  {
    slug: 'glytec-glucommander',
    tagline: 'Insulin dosing modules with FDA audit history.',
    title: 'Glytec – Glucommander Insulin Dosing Platform',
    subtitle: 'FDA-cleared clinical decision support software',
    company: 'TAOS Digital',
    period: 'Sep 2025 – Apr 2026',
    domain: 'Healthcare (FDA-regulated)',
    categories: ['Full Stack .NET'],
    featured: true,
    summary:
      'Built core insulin dosing modules – basal dosing, IV/SubQ transitions and QD/BID schedules – with full audit history for FDA traceability.',
    overview: [
      "Glucommander is Glytec's FDA-cleared clinical decision support software for insulin dosing, used by 400+ US hospitals.",
      'As part of the TAOS Digital engineering team, I contributed core dosing modules and supporting API, data and audit capabilities to the platform.',
    ],
    problem:
      'Clinicians need reliable, consistent insulin dosing guidance as patients move between care settings – for example from ICU insulin drips to daily injections – and every dose change must be traceable for regulatory compliance.',
    contribution: [
      'Built core insulin dosing modules, including basal dosing, IV and SubQ transitions, and QD/BID schedules.',
      'Contributed to workflows supporting transitions from ICU insulin drips to daily injections.',
      'Designed Entity Framework Core data models.',
      'Implemented audit history for dose changes and clinician actions to support FDA traceability.',
      'Improved API performance and reliability using asynchronous methods, centralised error handling, validation and logging.',
    ],
    implementation: [
      'ASP.NET Core Web API services written in C#, with Entity Framework Core over SQL Server.',
      'Asynchronous request handling and centralised exception handling for consistent API behaviour.',
      'Input validation and structured logging around dosing operations.',
      'Audit records capturing dose changes and clinician actions.',
      'Containerised development with Docker; work tracked in Jira, reviewed through Bitbucket pull requests and documented in Confluence.',
    ],
    challenges: [
      'Working within a regulated clinical domain where correctness and traceability are essential.',
      'Modelling dosing schedules and care-setting transitions cleanly in the data layer.',
      'Keeping a complete, queryable audit history without compromising API responsiveness.',
    ],
    outcome:
      'Dosing modules and audit capabilities were delivered in Agile sprints as part of the Glucommander platform. I contributed to the platform as a team member – I did not build the entire product.',
    tech: ['C#', 'ASP.NET Core Web API', 'Entity Framework Core', 'PHP', 'SQL Server', 'Docker', 'Bitbucket', 'Jira', 'Confluence'],
    flow: ['Clinician Action', 'ASP.NET Core API', 'Dosing Module', 'EF Core / SQL Server', 'Audit History'],
  },
  {
    slug: 'coupa-quickbooks-online',
    tagline: 'Power Automate flows syncing Coupa payments to QuickBooks.',
    title: 'Coupa to QuickBooks Online Integration',
    subtitle: 'Automated payment sync with Power Automate',
    company: 'TAOS Digital',
    domain: 'Finance & Accounting',
    categories: ['Integration & Automation'],
    featured: true,
    summary:
      'Power Automate flows, triggered from Power Apps, that post Coupa invoice and expense report payments into QuickBooks Online as bill payments.',
    overview: [
      'An integration between Coupa (spend management) and QuickBooks Online (accounting) built on the Microsoft Power Platform.',
    ],
    problem:
      'Payments recorded in Coupa need to be reflected in QuickBooks Online. Doing this manually is slow and risks missing or duplicated entries.',
    contribution: [
      'Developed Power Automate flows triggered from Power Apps.',
      'Integrated Coupa invoice and expense report payments into QuickBooks Online as bill payments.',
      'Implemented OAuth authentication.',
      'Developed REST API integrations.',
      'Implemented validation and duplicate prevention.',
      'Added email notifications for failures.',
    ],
    implementation: [
      'Power Apps provides the trigger point for the integration flow.',
      'Power Automate calls the Coupa API to retrieve paid invoices and expense report payments.',
      'Payloads are validated and checked for duplicates before posting.',
      'Bill payments are created through the QuickBooks Online REST API using OAuth.',
      'Failures generate email notifications so issues can be followed up.',
    ],
    challenges: [
      'Handling OAuth authentication against the accounting API.',
      'Preventing duplicate bill payments when flows are re-run.',
      'Surfacing failures clearly to the people who need to act on them.',
    ],
    tech: ['Power Automate', 'Power Apps', 'Coupa API', 'QuickBooks Online API', 'REST', 'OAuth', 'JSON'],
    flow: ['Power Apps Trigger', 'Power Automate', 'Coupa API', 'Validate & De-duplicate', 'QuickBooks Online'],
  },
  {
    slug: 'coupa-business-central',
    tagline: 'Boomi sync of Coupa Pay payments into Business Central.',
    title: 'Coupa to Microsoft Dynamics 365 Business Central',
    subtitle: 'Vendor payment synchronisation with Boomi',
    company: 'TAOS Digital',
    domain: 'Finance & Accounting',
    categories: ['Integration & Automation'],
    featured: true,
    summary:
      'A Boomi process that synchronises Coupa Pay vendor payments into Business Central as draft payment lines and marks them as exported in Coupa.',
    overview: [
      'An enterprise integration built on Boomi that connects Coupa Pay with Microsoft Dynamics 365 Business Central.',
    ],
    problem:
      'Vendor payments made through Coupa Pay need to reach the finance team in Business Central, and each payment should only be transferred once.',
    contribution: [
      'Built a Boomi process to synchronise Coupa Pay vendor payments into Microsoft Dynamics 365 Business Central as draft payment lines.',
      'Implemented exported-status updates in Coupa.',
    ],
    implementation: [
      'Boomi process retrieves vendor payments from Coupa Pay via REST APIs.',
      'Payments are mapped and written to Business Central as draft payment lines.',
      'Coupa records are updated with an exported status after a successful transfer.',
    ],
    challenges: [
      'Mapping payment data between two different financial data models.',
      'Keeping both systems consistent through exported-status tracking.',
    ],
    tech: ['Boomi', 'Coupa Pay', 'Dynamics 365 Business Central', 'REST APIs', 'JSON'],
    flow: ['Coupa Pay', 'Boomi Process', 'Map Payment Data', 'Business Central Draft Lines', 'Mark Exported in Coupa'],
  },
  {
    slug: 'ai-invoice-extraction-agent',
    tagline: 'Claude agent extracting invoice data, with human review.',
    title: 'AI-Powered Invoice Extraction Agent',
    subtitle: 'Claude Sonnet 4.5 agent in Boomi AgentStudio',
    company: 'TAOS Digital',
    domain: 'Finance & Accounts Payable',
    categories: ['Agentic AI', 'Integration & Automation'],
    featured: true,
    summary:
      'An AI agent that turns PDF and scanned invoices into validated, structured JSON, with confidence-based auto-approval and human review.',
    overview: [
      'An AI invoice extraction agent built in Boomi AgentStudio, running on Claude Sonnet 4.5, and connected to integration processes using the Boomi Agent Step.',
      'This is a professional project case study – not a publicly available AI product.',
    ],
    problem:
      'Invoices arrive as PDFs and scanned documents in varying layouts. Extracting their data by hand is slow, while fully automated extraction needs safeguards for uncertain results.',
    contribution: [
      'Developed an AI invoice extraction agent in Boomi AgentStudio.',
      'Used Claude Sonnet 4.5 for PDF and scanned invoice extraction.',
      'Implemented structured JSON input and output schemas.',
      'Implemented confidence-based processing: automatic approval at 0.85+ confidence and human review below that threshold.',
      'Used Claude Code and Boomi Companion plugins to build, package and deploy agents and integration processes through Boomi APIs.',
      'Connected AI agents to integrations using the Boomi Agent Step.',
    ],
    implementation: [
      'Invoice documents (PDF or scanned) are passed to an agent configured in Boomi AgentStudio.',
      'Claude Sonnet 4.5 extracts invoice fields into a predefined JSON output schema.',
      'A confidence score determines routing: 0.85 or above is approved automatically; anything lower goes to human review.',
      'The agent is invoked from Boomi integration processes through the Agent Step.',
      'Claude Code with Boomi Companion plugins was used to build, package and deploy the agent and processes via Boomi APIs.',
    ],
    challenges: [
      'Getting consistent, schema-conformant JSON from varied invoice layouts.',
      'Balancing automation with control through a human-in-the-loop threshold.',
      'Packaging and deploying agents and processes repeatably through APIs.',
    ],
    outcome:
      'High-confidence extractions (0.85+) flow straight through, while uncertain ones are routed to a person for review – keeping a human in control of edge cases.',
    tech: ['Boomi', 'Boomi AgentStudio', 'Claude Sonnet 4.5', 'Claude Code', 'Boomi Companion', 'REST APIs', 'JSON'],
    flow: ['Invoice PDF / Scan', 'Boomi AgentStudio', 'Claude Sonnet 4.5', 'Structured JSON', 'Confidence Check'],
  },
  {
    slug: 'fhpl-health-insurance',
    tagline: 'Claims, revenue, expense and P&L system.',
    title: 'FHPL Health Insurance (Apollo)',
    subtitle: 'Claims, revenue, expense and P&L system',
    company: 'Nexturn',
    domain: 'Health Insurance',
    categories: ['Full Stack .NET'],
    summary: 'Full stack development for a health insurance system covering claims, revenue and expense management, and profit and loss.',
    overview: [
      'A health insurance application covering claims management, revenue and expense management, and profit and loss reporting, backed by MySQL.',
    ],
    problem:
      'Insurance operations need claims, revenue, expenses and profit and loss information managed together in a dependable system.',
    contribution: [
      'Developed REST APIs using .NET Core, ASP.NET MVC and Web API.',
      'Developed front-end features using React, JavaScript, HTML5, CSS3 and Bootstrap.',
      'Worked on claims management, revenue and expense management, and the profit and loss system.',
    ],
    implementation: [
      '.NET Core / ASP.NET Web API back end.',
      'React-based user interface.',
      'MySQL database.',
    ],
    challenges: ['Representing financial and claims data accurately across related modules.'],
    tech: ['.NET Core', 'ASP.NET MVC', 'Web API', 'React', 'JavaScript', 'MySQL', 'Git'],
    flow: ['React UI', '.NET Web API', 'Claims / Revenue / Expense', 'MySQL'],
  },
  {
    slug: 'core-banking-migration',
    tagline: 'Customer, application, auth and session services.',
    title: 'Core Banking Migration',
    subtitle: 'Customer, application and session services',
    company: 'Nexturn',
    domain: 'Banking',
    categories: ['Full Stack .NET'],
    summary: 'Contributed to a core banking migration covering customer profiles, online applications, authentication and session services.',
    overview: ['A core banking migration project focused on customer-facing services.'],
    problem: 'Migrating banking services requires customer profiles, online applications, authentication and sessions to keep working reliably.',
    contribution: [
      'Worked on customer profile services.',
      'Worked on online application services.',
      'Worked on authentication and session services.',
    ],
    implementation: [
      'Service development on the .NET stack with REST APIs.',
      'SQL Server queries, stored procedures and triggers where required.',
    ],
    challenges: ['Handling authentication and session state carefully in a banking context.'],
    tech: ['.NET Core', 'Web API', 'REST APIs', 'SQL Server', 'Git'],
    flow: ['Customer Channel', 'Authentication', 'Session Service', 'Customer Profile / Applications'],
  },
  {
    slug: 'makemytrip',
    tagline: 'Web APIs for hotel, bus and flight booking.',
    title: 'MakeMyTrip',
    subtitle: 'Booking APIs for hotels, buses and flights',
    company: 'Nexturn',
    domain: 'Travel',
    categories: ['Full Stack .NET'],
    summary: 'Web API development with Microsoft SQL Server for hotel, bus and flight booking systems.',
    overview: ['Web API work supporting hotel, bus and flight booking systems.'],
    problem: 'Travel booking systems rely on dependable APIs and data access across multiple booking types.',
    contribution: [
      'Developed Web APIs for hotel, bus and flight booking systems.',
      'Worked with Microsoft SQL Server for booking data.',
    ],
    implementation: ['ASP.NET Web API services.', 'Microsoft SQL Server data access, queries and stored procedures.'],
    challenges: ['Supporting several booking types through consistent API design.'],
    tech: ['ASP.NET Web API', 'C#', 'Microsoft SQL Server', 'Git'],
    flow: ['Client App', 'Web API', 'Hotel / Bus / Flight', 'SQL Server'],
  },
  {
    slug: 'otis',
    tagline: 'SQL Server Always On, clustering and migrations.',
    title: 'OTIS',
    subtitle: 'SQL Server administration',
    company: 'Nexturn',
    domain: 'Database Administration',
    categories: ['Database'],
    summary: 'SQL Server administration including Always On availability, clustering and database migrations.',
    overview: ['A database administration engagement focused on Microsoft SQL Server.'],
    problem: 'Business databases need to remain available and be migrated safely.',
    contribution: [
      'SQL Server administration.',
      'Worked with Always On availability.',
      'Worked with clustering.',
      'Performed database migrations.',
    ],
    implementation: ['SQL Server Always On and clustering configuration.', 'Planned database migrations.'],
    challenges: ['Maintaining availability while carrying out migrations.'],
    tech: ['Microsoft SQL Server', 'Always On', 'Clustering', 'SSMS'],
    flow: ['Primary Node', 'Always On / Clustering', 'Secondary Node', 'Migration'],
  },
]

export const getProjectBySlug = (slug: string | undefined) => projects.find((p) => p.slug === slug)
