# Thomson Thamanampalli – Developer Portfolio

Personal portfolio of **Thomson Thamanampalli**, Full Stack .NET Developer | Cloud Engineer.
A fast, static, responsive single-page site with case-study pages, built for UK and international recruiters and hiring managers.

- Minimal dark design using a fixed palette – #2E4052 slate blue, #F0E5D8 cream, #A5C9CA sea glass, #D9BF77 sand gold, #C84B31 rust ("Coastal & Earthy") (all defined once in `src/index.css`) – with Bebas Neue display type and Barlow body text (self-hosted), plus a light-mode toggle
- Concise content: short About, compact skills, 3-bullet experience timeline, and an 8-card project gallery where each card opens a full detail view
- Hero: interactive 3D profile card (tilts with the mouse, drag to spin 360°, flips to a details side)
- About: interactive 3D orbit (React Three Fiber) with the profile photo and orbiting technology chips
- Three diagrams you can rotate a full 360° – Technology Ecosystem, Cloud Architecture and AI Agent Workflow
- 3D tilt project cards with a quick-view modal, glowing scroll timeline, glassmorphism surfaces
- Hero with profile photo, About, Skills, Experience timeline, Projects (filterable), AI & Automation, Education, Certifications, Contact
- A case-study page for every project (`/projects/<slug>`)
- SEO: title/description, canonical URL, Open Graph/Twitter cards, JSON-LD `Person` data, `sitemap.xml`, `robots.txt`
- Accessible: skip link, keyboard navigation, visible focus states, ARIA labels, reduced-motion support
- Custom 404 page, error boundary and loading state

## Technologies

| Area | Choice |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Routing | React Router |
| Icons | Lucide React (GitHub/LinkedIn marks are inline SVGs in `BrandIcons.tsx`) |
| Animation | Framer Motion (subtle, respects reduced motion) |
| 3D | three.js, @react-three/fiber, @react-three/drei (lazy-loaded) |
| Linting | oxlint |
| Hosting | Vercel (free tier) |

No backend, database or secret keys are required.

## Folder structure

```
thomson-portfolio/
├── public/
│   ├── images/profile.jpg      ← your photo
│   ├── resume.pdf              ← CV for the "Download CV" button
│   ├── favicon.svg             ← "T" monogram
│   ├── apple-touch-icon.png
│   ├── og-image.png            ← social sharing preview (1200×630)
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── src/
│   ├── assets/fonts/           ← self-hosted Inter font used for 3D labels
│   ├── components/             ← UI sections and reusable pieces
│   │   ├── 3d/                 ← HeroScene, TechnologyOrbit, CloudArchitecture, AIAgentWorkflow,
│   │   │                         DiagramViewer, InteractiveNode, FlowEdge, SceneControls, SceneShell, fallbacks
│   │   ├── Architecture.tsx  ProfileCard3D.tsx  TiltCard.tsx  ProjectModal.tsx  ProjectVisual.tsx
│   │   ├── Navbar.tsx  Hero.tsx  About.tsx  Skills.tsx  Experience.tsx
│   │   ├── Projects.tsx  ProjectCard.tsx  AISection.tsx  FlowDiagram.tsx
│   │   ├── Education.tsx  Certifications.tsx  Contact.tsx  Footer.tsx
│   │   └── Layout.tsx  Section.tsx  SectionHeading.tsx  Reveal.tsx  ProfilePhoto.tsx  ErrorBoundary.tsx  BrandIcons.tsx
│   ├── data/                   ← ALL CONTENT LIVES HERE
│   │   ├── profile.ts          ← name, title, contact, intro, CV toggle
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   ├── projects.ts         ← project cards + case-study content
│   │   ├── diagrams.ts         ← nodes, colours and descriptions for the 3D diagrams
│   │   └── certifications.ts   ← certifications + education
│   ├── hooks/                  ← useTheme, useActiveSection, useDocumentMeta
│   ├── pages/                  ← Home, ProjectDetail, NotFound
│   ├── App.tsx  main.tsx  index.css
├── index.html                  ← SEO meta tags + structured data
├── vercel.json                 ← SPA rewrites + asset caching
└── vite.config.ts
```

## Installation & local development

Requirements: [Node.js](https://nodejs.org) 20.19+ (22 LTS recommended) and Git. Open the folder in **VS Code**.

```bash
npm install        # install dependencies (first time only)
npm run dev        # start the dev server → http://localhost:5173
```

## Build

```bash
npm run build      # type-check + production build into /dist
npm run preview    # serve the production build locally → http://localhost:4173
npm run lint       # optional lint check
```

## Publish to GitHub

1. Sign in to GitHub and create a new **empty** repository, e.g. `thomson-portfolio` (no README/licence – this project already has them).
2. In a terminal inside this folder:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/thomsont944github/thomson-portfolio.git
   git push -u origin main
   ```

`node_modules` and `dist` are excluded by `.gitignore`.

> Note: `public/resume.pdf` contains your phone number and email. They are already public on the site, but if you would rather not publish the CV, delete the file and set `resume.enabled` to `false` in `src/data/profile.ts`.

## Deploy on Vercel (free)

1. Go to <https://vercel.com> and sign up with your GitHub account.
2. **Add New… → Project** → import the `thomson-portfolio` repository.
3. Vercel detects **Vite** automatically. Keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. *(Optional)* add the environment variable `VITE_CONTACT_FORM_ENDPOINT` (see below).
5. Click **Deploy**. After about a minute you get a free URL such as `https://thomson-portfolio.vercel.app`.

Every later `git push` to `main` redeploys automatically.

## Connect thomsonthamanampalli.com (later)

1. Buy the domain from any registrar (Namecheap, GoDaddy, Cloudflare, etc.).
2. In Vercel: **Project → Settings → Domains → Add** `thomsonthamanampalli.com` (also add `www.thomsonthamanampalli.com` and let Vercel redirect it).
3. At your registrar, add the DNS records Vercel shows. Usually:
   - `A` record, host `@` → `76.76.21.21`
   - `CNAME` record, host `www` → `cname.vercel-dns.com`

   (Always use the exact values Vercel displays – they can change.)
4. Wait for DNS to propagate (minutes to a few hours). Vercel issues HTTPS automatically.

The canonical URL, Open Graph tags, sitemap and robots file already point at `https://thomsonthamanampalli.com`. If you use a different domain, search and replace it in `index.html`, `public/sitemap.xml`, `public/robots.txt`, `src/hooks/useDocumentTitle.ts` and `src/data/profile.ts`.

## Contact form

By default the form validates input and opens the visitor's email app with the message pre-filled (`mailto:`). Nothing is sent from the browser to a server, so no secrets are involved.

To receive messages directly instead:

1. Create a free form at [Formspree](https://formspree.io) (or a similar service) and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. Add it in Vercel → **Settings → Environment Variables** as `VITE_CONTACT_FORM_ENDPOINT`, or locally in a `.env.local` file (see `.env.example`).
3. Redeploy. The form now POSTs JSON to that endpoint and shows sending/success/error states.

A form endpoint URL is public by design. **Never** place private API keys in `VITE_` variables or frontend code.

## Updating content

All text lives in `src/data/` – you never need to touch component code for content changes.

### Profile information
Edit `src/data/profile.ts`: name, title, email, phone, links, hero text, About paragraphs and highlights.
- `resume.enabled` – shows/hides the **Download CV** button.
- `showAvailabilityBadge` – set to `true` only if you want an "Open to new opportunities" badge.

### Add a new project
1. Open `src/data/projects.ts`.
2. Copy an existing object in the `projects` array and change:
   - `slug` – unique, URL-friendly (e.g. `azure-functions-migration`)
   - `title`, `subtitle`, `company`, `domain`, `categories`, `summary`
   - `overview`, `problem`, `contribution`, `implementation`, `challenges`, optional `outcome`
   - `tech` – technology badges
   - optional `flow` – 3–5 short step names for the generic diagram
3. Add the new URL to `public/sitemap.xml`.
4. To link it from the Experience timeline, set `projectSlug` on the matching entry in `src/data/experience.ts`.

New categories can be added to `ProjectCategory` / `projectCategories` – the filter buttons update automatically.

### 3D diagrams
Edit `src/data/diagrams.ts` to change node labels, descriptions, colours, shapes or positions (x, y, z) of the Technology Ecosystem, Cloud Architecture and AI Workflow. The hero's orbiting chips are defined in `CHIPS` inside `src/components/3d/HeroScene.tsx`.

How the 3D is kept fast and accessible:
- Each scene is downloaded only when you scroll near it and pauses rendering when off-screen.
- Phones get lower detail; visitors with "reduce motion" switched on get no auto-rotation or floating.
- If WebGL is unavailable, a static photo / 2D diagram is shown instead.
- Every diagram node also has a normal button below the canvas, so it works with a keyboard and screen readers.
- Zoom uses the + / – buttons (mouse-wheel zoom is off so the page scrolls normally). On touch screens, swipe sideways to rotate; vertical swipes scroll the page.

### Skills, experience, education, certifications
Edit `skills.ts`, `experience.ts` and `certifications.ts`. Only add a certification `verifyUrl` if you have a real public verification link.

### Update the profile photograph
Replace `public/images/profile.jpg` with a new JPEG using the **same file name** (portrait orientation 3:4, at least 800 px wide, under ~300 KB). It is used in the hero 3D card, the About 3D orbit (cropped to a circle around the face – adjust `texture.offset` in `HeroScene.tsx` if your face sits higher or lower), the About card and the fallback. If the image is missing, a "TT" monogram is shown instead.

### Update the CV
Replace `public/resume.pdf` (keep the file name).

### Social preview image
`public/og-image.png` (1200×630) is shown when the link is shared on LinkedIn, Slack, etc. Replace it with any 1200×630 image if you change your photo or title.

## Content principles

The content is taken from Thomson's CV. No statistics, testimonials, client logos, repositories or demo links have been invented, and no confidential client code, data or architecture is shown. Diagrams are generic illustrations.

---

Designed & Developed by Thomson Thamanampalli.

## Theme comparison tool (local only)
Open `http://localhost:5173/theme-preview` while `npm run dev` is running to compare five colour palettes on the real homepage (defined in `src/theme/themes.ts`). The active site theme lives in `src/index.css` (`@theme` tokens) and `DEFAULT_PALETTE` in `src/theme/palette.ts` (used by the 3D scenes) – keep the two in sync.
