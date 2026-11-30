import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navLinks, profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { Logo } from './Navbar'

const year = new Date().getFullYear()

export function Footer() {
  const contacts = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: profile.location },
  ]
  const socials = [
    { icon: GitHubIcon, label: 'GitHub', href: profile.github },
    { icon: LinkedInIcon, label: 'LinkedIn', href: profile.linkedin },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 dark:border-white/5">
      {/* Subtle animated background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-blob absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand-600/10 blur-3xl" />
        <div className="animate-blob absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-accent-400/10 blur-3xl [animation-delay:-8s]" />
        <div className="grid-bg absolute inset-0 opacity-50" />
      </div>

      <div className="container-page relative grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label={`${profile.name} – home`} className="inline-block rounded-xl">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            {profile.title}. Building scalable applications, cloud solutions and intelligent integrations.
          </p>
          <ul className="mt-5 flex gap-2.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${s.label} (opens in a new tab)`} title={s.label}>
                  <s.icon className="h-4.5 w-4.5" />
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email" title="Email">
                <Mail className="h-4.5 w-4.5" />
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <Link to={{ pathname: '/', hash: `#${l.id}` }} className="text-slate-600 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            {contacts.map((c) => (
              <li key={c.label} className="flex items-start gap-2.5">
                <c.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
                {c.href ? (
                  <a href={c.href} className="break-all text-slate-700 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-white">
                    {c.label}
                  </a>
                ) : (
                  <span className="text-slate-700 dark:text-slate-300">{c.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page relative flex flex-col items-center justify-between gap-4 border-t border-slate-200 py-6 dark:border-white/5 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-slate-500 dark:text-slate-400">Designed &amp; Developed by {profile.name}</p>
        <div className="flex items-center gap-4">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            © {year} {profile.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="icon-btn"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
