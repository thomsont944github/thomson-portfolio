import { Banknote, Bot, Database, HeartPulse, Landmark, Plane, Receipt, ShieldPlus, type LucideIcon } from 'lucide-react'

type Visual = { icon: LucideIcon; from: string; to: string; accent: string }

/** Original, generic illustration styles per project (no client branding or screenshots). */
const VISUALS: Record<string, Visual> = {
  'glytec-glucommander': { icon: HeartPulse, from: '#1d4ed8', to: '#3b82f6', accent: '#22d3ee' },
  'coupa-quickbooks-online': { icon: Receipt, from: '#2563eb', to: '#06b6d4', accent: '#5b9bff' },
  'coupa-business-central': { icon: Banknote, from: '#1e40af', to: '#22d3ee', accent: '#3b82f6' },
  'ai-invoice-extraction-agent': { icon: Bot, from: '#1e3a8a', to: '#2563eb', accent: '#22d3ee' },
  'fhpl-health-insurance': { icon: ShieldPlus, from: '#0891b2', to: '#2563eb', accent: '#67e8f9' },
  'core-banking-migration': { icon: Landmark, from: '#1e3a8a', to: '#1d4ed8', accent: '#22d3ee' },
  makemytrip: { icon: Plane, from: '#06b6d4', to: '#3b82f6', accent: '#8ab8ff' },
  otis: { icon: Database, from: '#059669', to: '#2563eb', accent: '#22d3ee' },
}

const DEFAULT: Visual = { icon: Database, from: '#2563eb', to: '#06b6d4', accent: '#22d3ee' }

function getVisual(slug: string) {
  return VISUALS[slug] ?? DEFAULT
}

/** Abstract gradient artwork with a floating domain icon, used on project cards and the project modal. */
export function ProjectVisual({ slug, className = '' }: { slug: string; className?: string }) {
  const v = getVisual(slug)
  const Icon = v.icon
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${v.from}, ${v.to})` }}
    >
      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={`dots-${slug}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="white" opacity="0.45" />
          </pattern>
        </defs>
        <rect width="400" height="200" fill={`url(#dots-${slug})`} />
        <circle cx="330" cy="40" r="90" fill="none" stroke="white" strokeOpacity="0.35" />
        <circle cx="330" cy="40" r="55" fill="none" stroke="white" strokeOpacity="0.25" />
        <circle cx="60" cy="190" r="70" fill={v.accent} fillOpacity="0.35" />
        <path d="M0 140 C 90 100, 160 180, 260 120 S 400 110, 400 110" stroke="white" strokeOpacity="0.5" fill="none" strokeWidth="1.5" />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="animate-float grid h-16 w-16 place-items-center rounded-2xl border border-white/40 bg-white/20 text-white shadow-xl backdrop-blur-md">
          <Icon className="h-8 w-8" />
        </span>
      </div>
    </div>
  )
}
