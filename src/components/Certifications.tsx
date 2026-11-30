import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/certifications'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Certifications() {
  return (
    <div id="certifications">
      <SectionHeading id="certifications-title" eyebrow="Certifications" title="Continuous learning" />
      <ul className="space-y-3" aria-labelledby="certifications-title">
        {certifications.map((c, i) => (
          <li key={c.name}>
            <Reveal delay={i * 0.05}>
              <div className="glass card-hover flex items-center gap-4 p-4 sm:p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent-400 to-lavender-400 text-white shadow-md shadow-accent-500/25">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-heading dark:text-white">{c.name}</p>
                  {c.issuer && <p className="text-sm text-slate-500 dark:text-slate-400">{c.issuer}</p>}
                </div>
                {c.verifyUrl && (
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label={`Verify ${c.name} (opens in a new tab)`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  )
}
