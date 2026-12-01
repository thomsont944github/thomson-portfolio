/**
 * Personal profile information.
 * Edit this file to update your name, title, contact details and introduction.
 */

export const profile = {
  name: 'Thomson Thamanampalli',
  shortName: 'Thomson',
  title: 'Full Stack .NET Developer | Cloud Engineer | Agentic AI & Integration Developer',
  /** Short version for tight spaces (cards, footer). */
  shortTitle: 'Full Stack .NET Developer | Cloud Engineer',
  experience: '4+ Years',
  location: 'Guntur, Andhra Pradesh, India',
  email: 'thomsonthamanampalli@gmail.com',
  phone: '+91 6304070026',
  phoneHref: 'tel:+916304070026',
  website: 'https://thomson-portfolio-six.vercel.app',
  github: 'https://github.com/thomsont944github',
  linkedin: 'https://www.linkedin.com/in/thomson-thamanampalli-9a3729235/',

  /** Photo lives in /public/images/profile.jpg */
  photo: '/images/profile.jpg',

  /**
   * CV download. The "Download CV" button only appears when `resume.enabled` is true.
   * Replace /public/resume.pdf with your latest approved CV, or set enabled to false to hide the button.
   */
  resume: {
    enabled: false,
    path: '/resume.pdf',
    fileName: 'Thomson_Thamanampalli_CV.pdf',
  },

  /** Set to true only if you want an "Open to opportunities" badge in the hero. */
  showAvailabilityBadge: false,

  headline: 'Building Scalable Applications, Cloud Solutions & Intelligent Integrations.',

  /** One-line hero introduction. */
  heroIntro:
    '4+ years building enterprise .NET applications, REST APIs, cloud solutions and AI-powered integrations across healthcare, finance, banking and travel.',

  /** Short About text (2 lines). */
  aboutSummary: [
    'I build reliable web applications, REST APIs and enterprise integrations with C#, ASP.NET Core, React, SQL Server and Microsoft Azure.',
    'Recently: insulin dosing modules for an FDA-cleared clinical platform, Power Automate and Boomi integrations, and a Claude-powered invoice extraction agent.',
  ],

  heroDescription: [
    'I am a Full Stack .NET Developer and Cloud Engineer with 4+ years of experience building enterprise applications, REST APIs, cloud solutions and intelligent automation workflows.',
    'I specialise in C#, ASP.NET Core, React, Microsoft Azure, enterprise API integrations and emerging Agentic AI technologies.',
  ],

  about: [
    'I am a Full Stack .NET Developer and Cloud Engineer with 4+ years of professional experience in developing web applications, REST APIs and enterprise integrations.',
    'My technical experience includes C#, ASP.NET Core, Entity Framework Core, React, SQL Server, Microsoft Azure and Docker.',
    'I have worked on enterprise projects across the healthcare, financial services, banking and travel domains.',
    'My experience also includes business process automation using Power Automate and Boomi, along with AI-powered invoice extraction agents built with Claude and Boomi AgentStudio.',
    'I enjoy solving complex engineering problems, building reliable software systems and exploring modern cloud and AI technologies.',
  ],

  /** Short factual highlights shown in the About section (no invented metrics). */
  highlights: [
    { label: 'Experience', value: '4+ years' },
    { label: 'Domains', value: 'Healthcare, Finance, Banking, Travel' },
    { label: 'Core stack', value: 'C# · ASP.NET Core · React · Azure' },
    { label: 'Currently', value: 'Cloud Engineer at TAOS Digital' },
  ],

  focusAreas: [
    { title: 'Backend & APIs', text: 'ASP.NET Core Web API, Entity Framework Core, async services and clean data models.' },
    { title: 'Full Stack', text: 'React front ends backed by .NET services and SQL Server.' },
    { title: 'Cloud & DevOps', text: 'Microsoft Azure, Docker, Git-based workflows and Agile delivery.' },
    { title: 'Integration & AI', text: 'Power Automate, Boomi and Claude-powered agents with human-in-the-loop review.' },
  ],
} as const

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'ai', label: 'AI' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const
