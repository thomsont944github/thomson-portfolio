/** Neutral placeholder while a 3D scene downloads. */
export function SceneLoader({ label = 'Loading 3D scene…' }: { label?: string }) {
  return (
    <div role="status" className="absolute inset-0 grid place-items-center">
      <div className="flex flex-col items-center gap-3">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-lavender-400 border-t-transparent" aria-hidden="true" />
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{label}</span>
      </div>
    </div>
  )
}
