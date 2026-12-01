import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  /** Word(s) in the title to highlight in soft pink. */
  highlight?: string
  description?: string
  id?: string
  /** Section number shown before the eyebrow, e.g. "01". */
  index?: string
}

export function SectionHeading({ eyebrow, title, highlight, description, id, index }: SectionHeadingProps) {
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : null
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="eyebrow flex items-center gap-3">
        {index && <span className="text-brand-600 dark:text-coral">{index}</span>}
        <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="font-display mt-3 text-5xl leading-none sm:text-6xl">
        {parts ? (
          <>
            {parts[0]}
            <span className="text-brand-600 dark:text-blush">{highlight}</span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-mist">{description}</p>}
    </Reveal>
  )
}
