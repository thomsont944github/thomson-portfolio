import { useState } from 'react'
import { profile } from '../../data/profile'

const chips = [
  { label: 'C#', className: 'top-[12%] left-[6%]', delay: '0s' },
  { label: '.NET', className: 'top-[8%] right-[10%]', delay: '1.2s' },
  { label: 'React', className: 'bottom-[22%] left-[2%]', delay: '0.6s' },
  { label: 'Azure', className: 'bottom-[14%] right-[6%]', delay: '1.8s' },
  { label: 'AI', className: 'top-[46%] right-[0%]', delay: '2.4s' },
]

/**
 * Static version of the hero visual: shown while the 3D scene loads and whenever WebGL is unavailable.
 * Uses the real photograph with an initials fallback if the image cannot load.
 */
export function HeroFallback() {
  const [error, setError] = useState(false)
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative aspect-square w-[min(78%,22rem)]">
        <div aria-hidden="true" className="absolute -inset-6 rounded-full border border-indigo-300/50 dark:border-lavender-400/30" />
        <div aria-hidden="true" className="absolute -inset-12 rounded-full border border-dashed border-accent-400/40" />
        <div className="bg-brand-gradient absolute inset-0 rounded-full p-[3px] shadow-2xl shadow-indigo-500/30">
          {error ? (
            <div role="img" aria-label={profile.name} className="bg-brand-gradient grid h-full w-full place-items-center rounded-full">
              <span className="font-mono text-6xl font-bold text-white">TT</span>
            </div>
          ) : (
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={804}
              height={1072}
              fetchPriority="high"
              onError={() => setError(true)}
              className="h-full w-full rounded-full border-4 border-white object-cover object-[50%_22%] dark:border-ink-800"
            />
          )}
        </div>
        {chips.map((c) => (
          <span
            key={c.label}
            aria-hidden="true"
            style={{ animationDelay: c.delay }}
            className={`glass animate-float absolute !rounded-xl px-3 py-1.5 font-mono text-xs font-semibold text-heading dark:text-white ${c.className}`}
          >
            {c.label}
          </span>
        ))}
      </div>
    </div>
  )
}
