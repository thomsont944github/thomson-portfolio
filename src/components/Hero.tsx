import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { ProfileCard3D } from './ProfileCard3D'

const coreStack = ['C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'React', 'Microsoft Azure', 'SQL Server', 'Docker', 'Power Automate', 'Boomi', 'Claude']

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

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Background (original): subtle grid + brand glow */}
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/15 blur-3xl dark:bg-brand-600/20"
      />

      <div className="container-page relative grid items-center gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <div>
          {profile.showAvailabilityBadge && (
            <motion.p {...fade(0)} className="badge-brand mb-6">
              Open to new opportunities
            </motion.p>
          )}

          <motion.p {...fade(0.05)} className="font-mono text-sm font-medium tracking-[0.25em] text-brand-600 uppercase dark:text-accent-400">
            {profile.name}
          </motion.p>
          <motion.p {...fade(0.1)} className="mt-3 text-base font-medium text-slate-600 sm:text-lg dark:text-slate-300">
            {profile.title}
          </motion.p>

          <motion.h1
            id="hero-title"
            {...fade(0.15)}
            className="mt-6 text-4xl leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.4rem]"
          >
            Building Scalable Applications,{' '}
            <span className="text-gradient">Cloud Solutions</span>{' '}
            &amp; Intelligent Integrations.
          </motion.h1>

          <motion.div {...fade(0.2)} className="mt-6 max-w-xl space-y-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            {profile.heroDescription.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </motion.div>

          <motion.div {...fade(0.25)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              Explore My Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <SocialLinks />
            <span className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <MapPin className="h-4 w-4" aria-hidden="true" /> {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProfileCard3D />
        </motion.div>
      </div>

      {/* Core stack strip */}
      <div className="container-page relative mt-20">
        <div className="flex items-center gap-8 border-t border-slate-200 pt-8 dark:border-white/5">
          <span className="shrink-0 font-mono text-xs tracking-[0.2em] text-slate-400 uppercase dark:text-slate-500">Core stack</span>
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
            <ul aria-label="Core technologies" className="animate-marquee flex w-max">
              {[...coreStack, ...coreStack].map((t, i) => (
                <li key={`${t}-${i}`} aria-hidden={i >= coreStack.length} className="pr-8 font-mono text-sm font-medium whitespace-nowrap text-slate-500 dark:text-slate-400">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
