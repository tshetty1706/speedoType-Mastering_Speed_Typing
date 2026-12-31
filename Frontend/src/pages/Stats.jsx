import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, Gauge, Target, Flag, Clock, ArrowRight, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { typingApi, statsApi } from '../services/api'
import StatsStrip from '../components/StatsStrip'
import TimerRecords from '../components/stats/TimerRecords'
import PerformanceOverview from '../components/stats/PerformanceOverview'

const TRACK_LABELS = {
  random: 'Random Words',
  numbers: 'Numbers & Symbols',
  poems: 'Poems',
  quotes: 'Quotes',
  stories: 'Stories',
  paragraphs: 'Paragraphs',
}

export default function Stats() {
  const { user, isAuthenticated, loading: authLoading } = useAuth()
  const [stats, setStats] = useState(null)
  const [recent, setRecent] = useState([])
  const [timerRecords, setTimerRecords] = useState([])
  const [overviewData, setOverviewData] = useState([])
  const [range, setRange] = useState('7d')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (authLoading || !isAuthenticated) return

    let active = true
    setLoading(true)
    setError(false)

    Promise.all([
      typingApi.getStats(),
      typingApi.getRecent(),
      statsApi.getPerformanceOverview(range),
    ])
      .then(([statsRes, recentRes, overviewRes]) => {
        if (!active) return
        setStats(statsRes.data || null)
        setRecent(Array.isArray(recentRes.data?.results) ? recentRes.data.results : [])
        setTimerRecords(
          Array.isArray(overviewRes.data?.timerRecords) ? overviewRes.data.timerRecords : []
        )
        setOverviewData(
          Array.isArray(overviewRes.data?.performanceOverview)
            ? overviewRes.data.performanceOverview
            : []
        )
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [isAuthenticated, authLoading, range])

  if (!authLoading && !isAuthenticated) {
    return (
      <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <BarChart3 className="mx-auto h-10 w-10 text-[var(--primary)]" />
          <h1 className="mt-4 font-sport text-2xl font-bold italic text-[var(--text)]">
            Track Your Racing Stats
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Sign in to save your completed races, personal bests, and track-wise performance.
          </p>
          <Link
            to="/signin"
            className="btn-primary-glow mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold"
          >
            <span>Sign In</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      {/* User Profile Card (Username & Email) */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--primary)] bg-[var(--surface-muted)] font-sport text-xl font-bold text-[var(--primary)]">
            {user?.username
              ? user.username.charAt(0).toUpperCase()
              : user?.email?.charAt(0).toUpperCase() || <User className="h-5 w-5" />}
          </div>
          <div>
            <h1 className="font-sport text-2xl font-bold italic text-[var(--text)]">
              {user?.username || 'Racer'}
            </h1>
            <p className="text-xs text-[var(--text-secondary)] sm:text-sm">{user?.email}</p>
          </div>
        </div>
        <Link
          to="/tracks"
          className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold sm:text-sm"
        >
          <span>Start New Race</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Main 4-Stat Strip */}
      <div className="mt-6">
        <StatsStrip stats={stats} loading={loading} error={error} />
      </div>

      {/* Additional Averages */}
      {stats && stats.totalRaces > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <Gauge className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-[var(--text-secondary)]">Average WPM</p>
              <p className="font-sport text-2xl font-bold italic text-[var(--text)]">
                {stats.averageWpm} WPM
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-[var(--text-secondary)]">Average Accuracy</p>
              <p className="font-sport text-2xl font-bold italic text-[var(--text)]">
                {stats.averageAccuracy}%
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Track-Wise Performance */}
      {stats?.byTrack?.length > 0 && (
        <section className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="font-sport text-xl font-bold italic text-[var(--text)]">
            Track Performance
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {stats.byTrack.map((t) => (
              <div
                key={t.track}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4"
              >
                <p className="text-sm font-bold text-[var(--text)]">{t.label}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span>Best: <strong className="text-[var(--primary)]">{t.bestWpm} WPM</strong></span>
                  <span>Avg: <strong className="text-[var(--text)]">{t.avgWpm} WPM</strong></span>
                  <span>Races: <strong className="text-[var(--text)]">{t.races}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}


      {/* Best Performance by Timer Duration */}
      <div className="mt-6">
        <TimerRecords records={timerRecords} loading={loading} />
      </div>

      {/* Performance Overview Interactive Graph */}
      <div className="mt-6">
        <PerformanceOverview
          data={overviewData}
          range={range}
          onRangeChange={setRange}
          loading={loading}
        />
      </div>

      {/* Recent Race History */}
      <section className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex items-center gap-2">
          <Flag className="h-5 w-5 text-[var(--primary)]" />
          <h2 className="font-sport text-xl font-bold italic text-[var(--text)]">
            Recent Races
          </h2>
        </div>

        {loading ? (
          <p className="mt-4 text-sm text-[var(--text-secondary)]">Loading your race history...</p>
        ) : error ? (
          <p className="mt-4 text-sm text-rose-400">Unable to load statistics right now. Please try again later.</p>
        ) : recent.length === 0 ? (
          <p className="mt-4 text-sm text-[var(--text-secondary)]">
            No completed races yet. Finish a typing race to see your real stats here!
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--border)] text-xs uppercase text-[var(--text-secondary)]">
                <tr>
                  <th className="py-2.5 pr-4">Track</th>
                  <th className="py-2.5 pr-4">Difficulty</th>
                  <th className="py-2.5 pr-4">WPM</th>
                  <th className="py-2.5 pr-4">Accuracy</th>
                  <th className="py-2.5 pr-4">Time</th>
                  <th className="py-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {recent.map((race) => (
                  <tr key={race._id} className="text-[var(--text)]">
                    <td className="py-3 pr-4 font-semibold">
                      {TRACK_LABELS[race.track] || race.track}
                    </td>
                    <td className="py-3 pr-4 capitalize text-[var(--text-secondary)]">
                      {race.difficulty}
                    </td>
                    <td className="py-3 pr-4 font-sport font-bold text-[var(--primary)]">
                      {race.wpm} WPM
                    </td>
                    <td className="py-3 pr-4">{race.accuracy}%</td>
                    <td className="py-3 pr-4 inline-flex items-center gap-1 text-[var(--text-secondary)]">
                      <Clock className="h-3.5 w-3.5" />
                      {race.duration}s
                    </td>
                    <td className="py-3 text-xs text-[var(--text-secondary)]">
                      {new Date(race.completedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}
