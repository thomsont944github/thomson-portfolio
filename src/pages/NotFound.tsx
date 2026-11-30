import { ArrowLeft, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDocumentMeta } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentMeta({ title: 'Page not found' })

  return (
    <section className="relative flex min-h-[80vh] items-center pt-24 pb-16">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
      <div className="container-page relative text-center">
        <p className="font-mono text-sm text-brand-600 dark:text-accent-400">HTTP 404</p>
        <h1 className="mt-4 text-5xl font-extrabold sm:text-7xl">
          <span className="text-gradient">404</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-slate-600 dark:text-slate-400">
          This route doesn't resolve to anything. The page may have moved, or the URL may be mistyped.
        </p>
        <pre className="mx-auto mt-8 inline-block rounded-xl border border-slate-200 bg-white px-5 py-3 text-left font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-ink-850 dark:text-slate-400">
          <code>
            <span className="text-brand-600 dark:text-brand-300">return</span> NotFound(<span className="text-emerald-600 dark:text-emerald-400">"Page not found"</span>);
          </code>
        </pre>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
          </Link>
          <Link to={{ pathname: '/', hash: '#projects' }} className="btn btn-secondary">
            <Compass className="h-4 w-4" aria-hidden="true" /> Browse projects
          </Link>
        </div>
      </div>
    </section>
  )
}
