/**
 * Content for the interactive 3D diagrams.
 * Positions are in 3D scene units (x: left/right, y: up/down, z: towards the viewer).
 * The diagrams are generic illustrations – they do not represent any confidential employer or client system.
 */

export type DiagramShape = 'sphere' | 'box' | 'octahedron' | 'icosahedron' | 'cylinder' | 'torus' | 'paper' | 'dodecahedron'

export type DiagramNode = {
  id: string
  label: string
  description: string
  color: string
  shape: DiagramShape
  position: [number, number, number]
  size?: number
  category?: string
}

export type DiagramEdge = { from: string; to: string; color?: string; arc?: number; dashed?: boolean }

export type DiagramCategory = { name: string; color: string }

/* ------------------------------------------------------------------ */
/* Category colours (shared)                                           */
/* ------------------------------------------------------------------ */

export const COLORS = {
  backend: '#f58f7c', // coral
  frontend: '#f2c4ce', // soft pink
  cloud: '#d6d6d6', // light grey
  data: '#a3a2a6', // grey-blush
  integration: '#c0503b', // deep coral
  ai: '#ffffff', // white
  neutral: '#a3a2a6',
  success: '#f58f7c',
  review: '#d6d6d6',
} as const

/* ------------------------------------------------------------------ */
/* A. Technology ecosystem                                             */
/* ------------------------------------------------------------------ */

export const ecosystemCategories: DiagramCategory[] = [
  { name: 'Backend', color: COLORS.backend },
  { name: 'Frontend', color: COLORS.frontend },
  { name: 'Cloud & DevOps', color: COLORS.cloud },
  { name: 'Database', color: COLORS.data },
  { name: 'Integration', color: COLORS.integration },
  { name: 'AI', color: COLORS.ai },
]

export const ecosystemCenter: DiagramNode = {
  id: 'thomson',
  label: 'THOMSON',
  description:
    'Full Stack .NET Developer | Cloud Engineer with 4+ years of experience building enterprise applications, REST APIs, integrations and AI agents.',
  color: '#f2c4ce',
  shape: 'sphere',
  position: [0, 0, 0],
  size: 0.75,
}

const ecosystemItems: Omit<DiagramNode, 'position'>[] = [
  { id: 'csharp', label: 'C#', category: 'Backend', color: COLORS.backend, shape: 'icosahedron', description: 'Primary language for backend services, APIs and business logic.' },
  { id: 'dotnet', label: '.NET', category: 'Backend', color: COLORS.backend, shape: 'octahedron', description: '.NET Core and ASP.NET MVC for building web applications and services.' },
  { id: 'aspnet', label: 'ASP.NET Core', category: 'Backend', color: COLORS.backend, shape: 'box', description: 'ASP.NET Core Web APIs with async methods, centralised error handling, validation and logging – used on the Glytec insulin dosing platform.' },
  { id: 'react', label: 'React', category: 'Frontend', color: COLORS.frontend, shape: 'torus', description: 'Front-end applications with React, JavaScript, HTML5, CSS3 and Bootstrap.' },
  { id: 'azure', label: 'Microsoft Azure', category: 'Cloud & DevOps', color: COLORS.cloud, shape: 'dodecahedron', description: 'Cloud platform I work with as a Cloud Engineer; certified in Microsoft Azure Fundamentals.' },
  { id: 'sql', label: 'SQL Server', category: 'Database', color: COLORS.data, shape: 'cylinder', description: 'Queries, stored procedures and triggers, plus administration with Always On, clustering and migrations.' },
  { id: 'docker', label: 'Docker', category: 'Cloud & DevOps', color: COLORS.cloud, shape: 'box', description: 'Containers – part of the technology stack on the Glytec project.' },
  { id: 'rest', label: 'REST API', category: 'Backend', color: COLORS.backend, shape: 'sphere', description: 'Designing REST APIs and integrating third-party APIs such as Coupa and QuickBooks Online with OAuth 2.0.' },
  { id: 'boomi', label: 'Boomi', category: 'Integration', color: COLORS.integration, shape: 'dodecahedron', description: 'Integration processes, e.g. syncing Coupa Pay vendor payments into Dynamics 365 Business Central.' },
  { id: 'agentic', label: 'Agentic AI', category: 'AI', color: COLORS.ai, shape: 'icosahedron', description: 'An AI invoice extraction agent on Claude Sonnet 4.5 in Boomi AgentStudio, with structured JSON and human review below 0.85 confidence.' },
]

/** Nodes are placed on a tilted orbit, alternating height for depth. */
export const ecosystemNodes: DiagramNode[] = ecosystemItems.map((item, i) => {
  const angle = (i / ecosystemItems.length) * Math.PI * 2
  const radius = 3.3
  return {
    ...item,
    size: 0.34,
    position: [Math.cos(angle) * radius, (i % 2 === 0 ? 0.7 : -0.7) + Math.sin(angle) * 0.35, Math.sin(angle) * radius],
  }
})

/* ------------------------------------------------------------------ */
/* B. Cloud architecture (generic)                                      */
/* ------------------------------------------------------------------ */

export const cloudNodes: DiagramNode[] = [
  {
    id: 'frontend',
    label: 'Frontend Application',
    color: COLORS.frontend,
    shape: 'box',
    position: [-4, 1.1, 0.6],
    description: 'A React single-page application. It calls the API over HTTPS and renders the user interface.',
  },
  {
    id: 'api',
    label: 'ASP.NET Core API',
    color: COLORS.backend,
    shape: 'octahedron',
    position: [-2.1, 0.2, -0.8],
    description: 'ASP.NET Core Web API – the entry point for requests, with validation, async endpoints and centralised error handling.',
  },
  {
    id: 'auth',
    label: 'Authentication Layer',
    color: COLORS.integration,
    shape: 'torus',
    position: [-0.1, 1.2, 0.8],
    description: 'Authentication and authorisation (for example OAuth 2.0 / token-based access) before any business logic runs.',
  },
  {
    id: 'logic',
    label: 'Business Logic',
    color: COLORS.cloud,
    shape: 'icosahedron',
    position: [1.9, 0.2, -0.6],
    description: 'C# domain services that apply business rules, orchestrate workflows and record audit history.',
  },
  {
    id: 'db',
    label: 'SQL Server Database',
    color: COLORS.data,
    shape: 'cylinder',
    position: [3.9, 1.0, 0.5],
    description: 'SQL Server accessed through Entity Framework Core – data models, stored procedures and transactions.',
  },
  {
    id: 'azure',
    label: 'Microsoft Azure Cloud',
    color: '#d6d6d6',
    shape: 'dodecahedron',
    position: [0, -1.7, 0],
    size: 0.55,
    description: 'Microsoft Azure hosts and scales the whole application – compute, managed database and monitoring.',
  },
]

export const cloudEdges: DiagramEdge[] = [
  { from: 'frontend', to: 'api', color: COLORS.frontend },
  { from: 'api', to: 'auth', color: COLORS.backend },
  { from: 'auth', to: 'logic', color: COLORS.integration },
  { from: 'logic', to: 'db', color: COLORS.cloud },
  { from: 'db', to: 'azure', color: COLORS.data, arc: -0.4 },
]

/* ------------------------------------------------------------------ */
/* C. AI agent workflow (illustrative version of the invoice project)  */
/* ------------------------------------------------------------------ */

export const aiCategories: DiagramCategory[] = [
  { name: 'Input', color: COLORS.frontend },
  { name: 'Integration', color: COLORS.integration },
  { name: 'AI', color: COLORS.ai },
  { name: 'Validation', color: COLORS.cloud },
  { name: 'Outcome', color: COLORS.success },
]

export const aiNodes: DiagramNode[] = [
  {
    id: 'pdf',
    label: 'Invoice PDF',
    color: COLORS.frontend,
    shape: 'paper',
    category: 'Input',
    position: [-5, 0, 0],
    description: 'A PDF or scanned invoice enters the workflow.',
  },
  {
    id: 'agentstudio',
    label: 'Boomi AgentStudio',
    color: COLORS.integration,
    shape: 'dodecahedron',
    category: 'Integration',
    position: [-3, 0.7, 0.8],
    description: 'The agent is built in Boomi AgentStudio and invoked from integration processes through the Boomi Agent Step.',
  },
  {
    id: 'claude',
    label: 'Claude Sonnet 4.5',
    color: COLORS.ai,
    shape: 'icosahedron',
    category: 'AI',
    size: 0.46,
    position: [-0.9, 0, -0.5],
    description: 'Claude Sonnet 4.5 reads the PDF or scanned invoice and extracts its fields.',
  },
  {
    id: 'json',
    label: 'Structured JSON',
    color: COLORS.ai,
    shape: 'box',
    category: 'AI',
    position: [1.2, 0.7, 0.6],
    description: 'Output follows a predefined JSON schema, so results are predictable and machine-validated.',
  },
  {
    id: 'confidence',
    label: 'Confidence Validation',
    color: COLORS.cloud,
    shape: 'octahedron',
    category: 'Validation',
    position: [3.1, 0, -0.2],
    description: 'Each extraction carries a confidence score that decides how it is routed.',
  },
  {
    id: 'approve',
    label: 'Automatic Approval',
    color: COLORS.success,
    shape: 'sphere',
    category: 'Outcome',
    position: [5, 1.2, 0.7],
    description: 'Results with confidence of 0.85 or above are approved automatically.',
  },
  {
    id: 'review',
    label: 'Human Review',
    color: COLORS.review,
    shape: 'sphere',
    category: 'Outcome',
    position: [5, -1.2, -0.7],
    description: 'Results below 0.85 confidence are routed to a person for review – keeping a human in the loop.',
  },
]

export const aiEdges: DiagramEdge[] = [
  { from: 'pdf', to: 'agentstudio', color: COLORS.frontend },
  { from: 'agentstudio', to: 'claude', color: COLORS.integration },
  { from: 'claude', to: 'json', color: COLORS.ai },
  { from: 'json', to: 'confidence', color: COLORS.ai },
  { from: 'confidence', to: 'approve', color: COLORS.success, arc: 0.3 },
  { from: 'confidence', to: 'review', color: COLORS.review, arc: -0.3 },
]
