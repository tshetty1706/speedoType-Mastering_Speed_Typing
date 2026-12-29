import { Flag, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function FirstLoginModal() {
  const { firstLoginUsername, dismissFirstLoginModal } = useAuth()

  if (!firstLoginUsername) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-grid-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[var(--primary)]/60 bg-[var(--surface)] p-8 text-center shadow-[0_0_50px_-10px_rgba(180,255,0,0.35)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
          <Flag className="h-7 w-7" />
        </div>

        <h2
          id="welcome-grid-title"
          className="mt-5 font-sport text-3xl font-bold italic text-[var(--text)]"
        >
          Welcome to the <span className="text-[var(--primary)]">Grid!</span>
        </h2>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Your racing identity is ready.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-[var(--primary)]/50 bg-[var(--surface-muted)] px-5 py-4">
          <Sparkles className="h-5 w-5 text-[var(--primary)]" />
          <span className="font-sport text-2xl font-bold italic tracking-wide text-[var(--primary)]">
            {firstLoginUsername}
          </span>
        </div>

        <button
          type="button"
          onClick={dismissFirstLoginModal}
          className="btn-primary-glow mt-7 w-full rounded-full px-6 py-3 font-sport text-base font-bold italic uppercase tracking-wide"
        >
          Let&apos;s Race
        </button>
      </div>
    </div>
  )
}
