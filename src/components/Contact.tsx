import { CheckCircle2, Copy, Loader2, Mail, MapPin, Phone, Send, TriangleAlert } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SectionHeading } from './SectionHeading'

/**
 * Optional form service endpoint (e.g. Formspree: https://formspree.io/f/<id>).
 * Set VITE_CONTACT_FORM_ENDPOINT in Vercel → Project → Settings → Environment Variables.
 * A form endpoint URL is public by design – never put private API keys in frontend code.
 * When not set, the form falls back to opening the visitor's email app (mailto).
 */
const FORM_ENDPOINT = (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() || ''

type Fields = { name: string; email: string; subject: string; message: string }
type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

const EMPTY: Fields = { name: '', email: '', subject: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(f: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {}
  if (!f.name.trim()) errors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(f.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!f.subject.trim()) errors.subject = 'Please add a subject.'
  if (f.message.trim().length < 10) errors.message = 'Please write a message (at least 10 characters).'
  return errors
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)

  const update = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0]
      document.getElementById(`contact-${first}`)?.focus()
      return
    }

    if (!FORM_ENDPOINT) {
      const body = `${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}`
      const href = `mailto:${profile.email}?subject=${encodeURIComponent(fields.subject.trim())}&body=${encodeURIComponent(body)}`
      window.location.href = href
      setStatus('mailto')
      return
    }

    try {
      setStatus('sending')
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      setStatus('sent')
      setFields(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  const contactItems = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: 'Location', value: profile.location },
  ]

  const fieldClass = (key: keyof Fields) => `input ${errors[key] ? '!border-red-500 focus:!ring-red-500/15' : ''}`

  return (
    <Section id="contact" labelledBy="contact-title" className="bg-section-blue overflow-hidden">
      <div aria-hidden="true" className="animate-blob pointer-events-none absolute -bottom-40 -right-24 h-[26rem] w-[26rem] rounded-full bg-brand-300/30 blur-3xl dark:bg-brand-600/10" />
      <SectionHeading
        id="contact-title"
        eyebrow="Contact"
        title="Let's build something reliable together."
        description="Whether you are hiring for a .NET, cloud or integration role, or want to talk about Agentic AI in enterprise workflows, I'd be glad to hear from you."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <div className="glass glow-border h-full p-6 sm:p-8">
            <h3 className="text-lg font-semibold">{profile.name}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{profile.title}</p>

            <ul className="mt-8 space-y-5">
              {contactItems.map((item) => (
                <li key={item.label} className="flex items-start gap-4">
                  <span className="bg-brand-gradient grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-md shadow-indigo-500/25">
                    <item.icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs tracking-wider text-slate-500 uppercase">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="font-medium break-all text-heading hover:text-brand-600 dark:text-white dark:hover:text-brand-300">
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-medium text-heading dark:text-white">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-white/5">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !px-4 !py-2.5">
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !px-4 !py-2.5">
                <GitHubIcon className="h-4 w-4" /> GitHub
              </a>
              <button type="button" onClick={copyEmail} className="btn btn-ghost !px-3 !py-2.5" aria-live="polite">
                {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Email copied' : 'Copy email'}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} noValidate className="glass p-6 sm:p-8" aria-describedby="contact-form-note">
            <div className="grid gap-5 sm:grid-cols-2">
              {(['name', 'email'] as const).map((key) => (
                <div key={key}>
                  <label htmlFor={`contact-${key}`} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    {key === 'name' ? 'Name' : 'Email'}
                  </label>
                  <input
                    id={`contact-${key}`}
                    name={key}
                    type={key === 'email' ? 'email' : 'text'}
                    autoComplete={key === 'email' ? 'email' : 'name'}
                    value={fields[key]}
                    onChange={update(key)}
                    aria-invalid={!!errors[key]}
                    aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
                    className={fieldClass(key)}
                    placeholder={key === 'name' ? 'Your name' : 'you@company.com'}
                  />
                  {errors[key] && (
                    <p id={`contact-${key}-error`} className="mt-1.5 text-xs text-red-500">
                      {errors[key]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                value={fields.subject}
                onChange={update('subject')}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={fieldClass('subject')}
                placeholder="e.g. .NET Developer role at …"
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1.5 text-xs text-red-500">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                value={fields.message}
                onChange={update('message')}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${fieldClass('message')} resize-y`}
                placeholder="Tell me a little about the role or project…"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-red-500">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id="contact-form-note" className="text-xs text-slate-500 dark:text-slate-500">
                {FORM_ENDPOINT
                  ? 'Your message is sent securely via a form service.'
                  : 'Submitting opens your email app with this message pre-filled.'}
              </p>
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </div>

            <div aria-live="polite" className="mt-4 empty:hidden">
              {status === 'sent' && (
                <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Thanks – your message has been sent. I'll reply soon.
                </p>
              )}
              {status === 'mailto' && (
                <p className="flex items-center gap-2 rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-800 dark:bg-brand-500/10 dark:text-brand-200">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Your email app should now be open. If nothing happened, email me directly at{' '}
                    <a className="font-medium underline" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                    .
                  </span>
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">
                  <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Sorry, the message could not be sent. Please email{' '}
                    <a className="font-medium underline" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>{' '}
                    instead.
                  </span>
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
