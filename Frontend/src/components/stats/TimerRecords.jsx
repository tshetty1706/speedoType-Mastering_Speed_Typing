import { useState } from 'react'

export default function TimerRecords({ records = [], loading = false }) {
  const [activeDuration, setActiveDuration] = useState(null)

  const formatDate = (iso) => {
    if (!iso) return ''
    return new Date(iso).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <section
      aria-label="Best performance by timer duration"
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-md"
    >
      <div className="grid grid-cols-2 divide-y divide-[var(--border)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {records.map((rec) => {
          const isOpen = activeDuration === rec.duration
          return (
            <div
              key={rec.duration}
              tabIndex={0}
              onMouseEnter={() => setActiveDuration(rec.duration)}
              onMouseLeave={() => setActiveDuration(null)}
              onFocus={() => setActiveDuration(rec.duration)}
              onBlur={() => setActiveDuration(null)}
              onClick={() =>
                setActiveDuration((prev) => (prev === rec.duration ? null : rec.duration))
              }
              className="relative flex min-h-[126px] cursor-pointer flex-col items-center justify-center px-4 py-5 text-center transition-colors hover:bg-[var(--surface-muted)]/60 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--primary)]/50"
            >
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                {rec.duration} seconds
              </span>

              {loading ? (
                <div className="mt-3 h-8 w-16 animate-pulse rounded bg-[var(--surface-muted)]" />
              ) : !rec.hasRecord ? (
                <>
                  <span className="mt-2 font-sport text-3xl font-bold text-[var(--text-secondary)]/50">
                    --
                  </span>
                  <span className="mt-1 text-[11px] text-[var(--text-secondary)]">
                    No races yet
                  </span>
                </>
              ) : isOpen ? (
                <div className="mt-2 space-y-0.5 text-xs leading-snug">
                  <p className="font-sport font-bold text-[var(--primary)]">
                    {rec.bestWpm} wpm
                  </p>
                  <p className="text-[var(--text)]">{rec.accuracy}% acc</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    {rec.track} · {rec.difficulty}
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    {formatDate(rec.completedAt)}
                  </p>
                </div>
              ) : (
                <>
                  <span className="mt-1 font-sport text-4xl font-bold italic leading-none text-[var(--text)]">
                    {rec.bestWpm}
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-[var(--text-secondary)]">
                    {rec.accuracy}%
                  </span>
                </>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
