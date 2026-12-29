import { BarChart3 } from 'lucide-react'
import StatsStrip from '../components/StatsStrip'

export default function Stats() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="flex items-center gap-3">
        <BarChart3 className="h-7 w-7 text-[var(--primary)]" />
        <h1 className="font-sport text-3xl font-bold italic text-[var(--text)]">
          Your Stats
        </h1>
      </div>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        Track your WPM progress, accuracy, and race history.
      </p>
      <div className="mt-6">
        <StatsStrip />
      </div>
    </main>
  )
}
