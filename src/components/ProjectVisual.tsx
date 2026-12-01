import { Banknote, Bot, Database, HeartPulse, Landmark, Plane, Receipt, ShieldPlus, type LucideIcon } from 'lucide-react'

/** Domain icon per project – original, generic artwork (no client branding or screenshots). */
const ICONS: Record<string, LucideIcon> = {
  'glytec-glucommander': HeartPulse,
  'coupa-quickbooks-online': Receipt,
  'coupa-business-central': Banknote,
  'ai-invoice-extraction-agent': Bot,
  'fhpl-health-insurance': ShieldPlus,
  'core-banking-migration': Landmark,
  makemytrip: Plane,
  otis: Database,
}

/** Small outlined icon tile used on project cards. */
export function ProjectIcon({ slug }: { slug: string }) {
  const Icon = ICONS[slug] ?? Database
  return (
    <span
      aria-hidden="true"
      className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-blush/50 text-brand-600 dark:text-coral"
    >
      <Icon className="h-4.5 w-4.5" />
    </span>
  )
}

/** Header artwork for the project detail view: grey panel, fine grid and a coral domain icon. */
export function ProjectVisual({ slug, className = '' }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? Database
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-surface ${className}`}>
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(214 214 214 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(214 214 214 / 0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_70%_50%,rgba(245,143,124,0.14),transparent_60%)]" />
      <div className="absolute inset-0 flex items-center px-8">
        <span className="grid h-14 w-14 place-items-center rounded-lg border border-coral/50 text-coral">
          <Icon className="h-7 w-7" />
        </span>
      </div>
    </div>
  )
}
