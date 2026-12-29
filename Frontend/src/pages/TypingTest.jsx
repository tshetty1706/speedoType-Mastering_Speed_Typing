import { useSearchParams, Link } from 'react-router-dom'
import { ArrowLeft, Flag, Gauge } from 'lucide-react'
import { DEFAULT_TRACKS } from '../components/TypingTracks'

export default function TypingTest() {
  const [searchParams] = useSearchParams()
  const trackSlug = searchParams.get('track') || 'random'
  const selectedTrack =
    DEFAULT_TRACKS.find((t) => t.slug === trackSlug) || DEFAULT_TRACKS[0]

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-lg">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
          <Gauge className="h-8 w-8" />
        </div>
        <h1 className="mt-4 font-sport text-3xl font-bold italic text-[var(--text)]">
          {selectedTrack.title} Track
        </h1>
        <p className="mt-2 text-[var(--text-secondary)]">
          {selectedTrack.description}
        </p>
        <div className="mt-8 rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface-muted)] p-8">
          <Flag className="mx-auto h-6 w-6 text-[var(--primary)]" />
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Interactive typing race engine for <strong className="text-[var(--text)]">{selectedTrack.title}</strong> is ready to be connected here.
          </p>
        </div>
      </div>
    </main>
  )
}
