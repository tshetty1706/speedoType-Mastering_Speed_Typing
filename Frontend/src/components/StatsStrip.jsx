import { Trophy, Target, BarChart3, Star } from 'lucide-react'

const DEFAULT_STATS = {
  bestSpeed: 98,
  bestAccuracy: 99,
  totalRaces: 12,
  topTrack: 'Quotes',
}

export default function StatsStrip({ stats = DEFAULT_STATS, loading = false }) {
  const items = [
    {
      label: 'Your Best Speed',
      value: `${stats.bestSpeed ?? DEFAULT_STATS.bestSpeed} WPM`,
      icon: Trophy,
    },
    {
      label: 'Your Best Accuracy',
      value: `${stats.bestAccuracy ?? DEFAULT_STATS.bestAccuracy}%`,
      icon: Target,
    },
    {
      label: 'Total Races',
      value: `${stats.totalRaces ?? DEFAULT_STATS.totalRaces}`,
      icon: BarChart3,
    },
    {
      label: 'Top Track',
      value: stats.topTrack || DEFAULT_STATS.topTrack,
      icon: Star,
    },
  ]

  return (
    <section
      aria-label="Performance Statistics"
      className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-10"
    >
      <div className="stats-strip relative overflow-hidden rounded-2xl">
        {/* Checkered pattern on right edge */}
        <div
          className="checker-pattern pointer-events-none absolute inset-y-0 right-0 hidden w-44 opacity-80 sm:block"
          style={{
            maskImage: 'linear-gradient(to left, black 35%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to left, black 35%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-2 lg:grid-cols-4">
          {items.map(({ label, value, icon: Icon }, index) => (
            <div
              key={label}
              className={`flex items-center gap-3.5 px-5 py-4 sm:px-7 ${
                index !== 0 ? 'lg:border-l lg:border-[var(--border)]' : ''
              } ${index % 2 === 1 ? 'border-l border-[var(--border)]' : ''} ${
                index >= 2 ? 'border-t border-[var(--border)] lg:border-t-0' : ''
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[var(--text-secondary)]">
                  {label}
                </p>
                <p className="font-sport text-lg font-bold italic text-[var(--primary)] sm:text-xl">
                  {loading ? '—' : value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
