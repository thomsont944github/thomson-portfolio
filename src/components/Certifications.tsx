import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/certifications'
import { Reveal } from './Reveal'

export function Certifications() {
  return (
    <Reveal delay={0.05}>
      <div id="certifications">
        <h3 id="certifications-title" className="font-mono text-xs tracking-[0.18em] text-brand-700 uppercase dark:text-coral">
          Certifications
        </h3>
        <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/[0.07] dark:border-white/[0.07]" aria-labelledby="certifications-title">
          {certifications.map((c) => (
            <li key={c.name} className="flex items-center gap-3 py-4">
              <Award className="h-4 w-4 shrink-0 text-blush" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-900 dark:text-white">{c.name}</p>
                {c.issuer && <p className="text-sm text-slate-500 dark:text-slate-400">{c.issuer}</p>}
              </div>
              {c.verifyUrl && (
                <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`Verify ${c.name} (opens in a new tab)`}>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}
