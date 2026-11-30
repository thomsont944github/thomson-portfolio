import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { hasError: boolean }

/** Catches unexpected rendering errors (e.g. a failed lazy-loaded chunk) and shows a friendly fallback. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unexpected error:', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert" className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-2xl font-bold">Something went wrong.</h1>
        <p className="max-w-md text-slate-600 dark:text-slate-400">
          Please refresh the page. If the problem continues, you can reach me at thomsonthamanampalli@gmail.com.
        </p>
        <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
          Reload page
        </button>
      </div>
    )
  }
}
