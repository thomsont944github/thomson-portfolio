import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { ProfileCard3D } from './ProfileCard3D'

const coreStack = ['C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'React', 'Microsoft Azure', 'SQL Server', 'Docker', 'Power Automate', 'Boomi', 'Claude']

const roles = ['Full Stack .NET Developer', 'Cloud Engineer', 'Agentic AI & Integration Developer']

export function SocialLinks({ className = '' }: { className?: string }) {
  const links = [
    { href: profile.github, label: 'GitHub', icon: <GitHubIcon className="h-4.5 w-4.5" />, external: true },
    { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedInIcon className="h-4.5 w-4.5" />, external: true },
    { href: `mailto:${profile.email}`, label: 'Email', icon: <Mail className="h-4.5 w-4.5" />, external: false },
  ]
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            className="icon-btn"
            aria-label={`${l.label}${l.external ? ' (opens in a new tab)' : ''}`}
            title={l.label}
            {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {l.icon}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  const facts = [
    { value: '4+', label: 'Years experience' },
    { value: String(projects.length), label: 'Enterprise projects' },
    { value: '4', label: 'Industry domains' },
  ]

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      {/* Atmospheric background: soft grey light falling on charcoal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dark:bg-[radial-gradient(60rem_40rem_at_75%_20%,rgba(79,79,81,0.55),transparent_70%)]"
      />
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.25fr_0.85fr] lg:gap-10">
        <div>
          {profile.showAvailabilityBadge && (
            <motion.p {...fade(0)} className="badge-brand mb-6">
              Open to new opportunities
            </motion.p>
          )}

          <motion.p {...fade(0.05)} className="eyebrow">
            Hello, I&apos;m
          </motion.p>

          <motion.h1 id="hero-title" {...fade(0.1)} className="mt-3 leading-[0.86]">
            <span className="font-display block text-[clamp(4.5rem,13vw,9.5rem)] text-brand-600 dark:text-coral">Thomson</span>
            <span className="font-display block text-[clamp(2.6rem,7.4vw,5.6rem)] text-slate-900 dark:text-white">Thamanampalli</span>
          </motion.h1>

          <motion.p
            {...fade(0.15)}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold tracking-[0.14em] text-slate-800 uppercase sm:text-base dark:text-white"
          >
            {roles.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {r}
                {i < roles.length - 1 && <span className="text-brand-600 dark:text-spark" aria-hidden="true">/</span>}
              </span>
            ))}
          </motion.p>

          <motion.p {...fade(0.2)} className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-mist">
            {profile.heroIntro}
          </motion.p>

          <motion.div {...fade(0.25)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
            {profile.resume.enabled && (
              <a href={profile.resume.path} download={profile.resume.fileName} className="btn btn-ghost">
                <Download className="h-4 w-4" aria-hidden="true" /> Download CV
              </a>
            )}
          </motion.div>

          <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <SocialLinks />
            <span className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <MapPin className="h-4 w-4" aria-hidden="true" /> {profile.location}
            </span>
          </motion.div>

          <motion.dl {...fade(0.35)} className="mt-10 grid max-w-md grid-cols-3 divide-x divide-slate-200 dark:divide-white/10">
            {facts.map((f) => (
              <div key={f.label} className="px-4 first:pl-0">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-4xl text-brand-600 dark:text-stat">{f.value}</dd>
                <dd className="text-xs tracking-wide text-slate-500 uppercase dark:text-slate-400">{f.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProfileCard3D />
        </motion.div>
      </div>

      {/* Core expertise strip */}
      <div className="container-page relative mt-16">
        <div className="flex items-center gap-8 border-y border-slate-200 py-5 dark:border-white/[0.07]">
          <span className="shrink-0 font-mono text-xs tracking-[0.2em] text-brand-600 uppercase dark:text-blush">Core stack</span>
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
            <ul aria-label="Core technologies" className="animate-marquee flex w-max">
              {[...coreStack, ...coreStack].map((t, i) => (
                <li
                  key={`${t}-${i}`}
                  aria-hidden={i >= coreStack.length}
                  className="flex items-center gap-8 pr-8 font-mono text-sm whitespace-nowrap text-slate-600 dark:text-mist"
                >
                  {t}
                  <span className="h-1 w-1 rounded-full bg-spark" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
