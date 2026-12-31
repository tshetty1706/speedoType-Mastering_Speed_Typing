import { useState } from 'react'
import { BarChart3 } from 'lucide-react'
import Speedometer from '../typing/Speedometer'

const RANGES = [
  { key: '7d', label: 'Last 7 Days' },
  { key: '30d', label: 'Last 30 Days' },
  { key: 'all', label: 'All Time' },
]

function buildPath(points) {
  if (points.length === 0) return ''
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`
  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1]
    const curr = points[i]
    const midX = (prev.x + curr.x) / 2
    d += ` C ${midX} ${prev.y}, ${midX} ${curr.y}, ${curr.x} ${curr.y}`
  }
  return d
}

export default function PerformanceOverview({
  data = [],
  range = '7d',
  onRangeChange,
  loading = false,
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const avgWpm =
    data.length > 0 ? Math.round(data.reduce((s, d) => s + d.wpm, 0) / data.length) : 0
  const avgAcc =
    data.length > 0
      ? (data.reduce((s, d) => s + d.accuracy, 0) / data.length).toFixed(1)
      : '0.0'

  const width = 680
  const height = 210
  const padLeft = 36
  const padRight = 18
  const padTop = 18
  const padBottom = 30
  const plotW = width - padLeft - padRight
  const plotH = height - padTop - padBottom

  const maxWpm = Math.max(100, ...data.map((d) => d.wpm), 120)
  const yTicks = [0, 30, 60, 90, 120, Math.max(150, maxWpm)]

  const getX = (i) =>
    data.length <= 1 ? padLeft + plotW / 2 : padLeft + (i / (data.length - 1)) * plotW
  const getWpmY = (val) => padTop + plotH - (Math.min(val, yTicks[yTicks.length - 1]) / yTicks[yTicks.length - 1]) * plotH
  const getAccY = (val) => padTop + plotH - (Math.min(val, 100) / 100) * plotH

  const wpmPoints = data.map((d, i) => ({ x: getX(i), y: getWpmY(d.wpm), data: d }))
  const accPoints = data.map((d, i) => ({ x: getX(i), y: getAccY(d.accuracy), data: d }))
  const hovered = hoveredIndex !== null ? data[hoveredIndex] : null

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-md sm:p-6">
      {/* Header + Range Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <BarChart3 className="h-5 w-5 text-[var(--primary)]" />
          <h2 className="font-sport text-xl font-bold italic text-[var(--text)]">
            Performance Overview
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          {RANGES.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => onRangeChange(r.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                range === r.key
                  ? 'bg-[var(--primary)] text-[var(--primary-contrast)]'
                  : 'border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-secondary)] hover:border-[var(--primary)] hover:text-[var(--text)]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center gap-6 text-xs text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
          WPM
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          Accuracy (%)
        </span>
      </div>

      {/* Chart + Right Summary Gauge */}
      <div className="mt-3 grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_220px]">
        <div className="relative w-full overflow-x-auto">
          {loading ? (
            <div className="flex h-[210px] items-center justify-center text-sm text-[var(--text-secondary)]">
              Loading performance chart...
            </div>
          ) : data.length === 0 ? (
            <div className="flex h-[210px] items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface-muted)]/40 px-4 text-center text-sm text-[var(--text-secondary)]">
              Your performance journey starts here. Complete your first race to see your stats.
            </div>
          ) : (
            <>
              <svg viewBox={`0 0 ${width} ${height}`} className="h-[210px] w-full min-w-[420px]">
                {/* Grid lines */}
                {yTicks.map((tick) => {
                  const y = getWpmY(tick)
                  return (
                    <g key={tick}>
                      <line
                        x1={padLeft}
                        x2={width - padRight}
                        y1={y}
                        y2={y}
                        stroke="var(--border)"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={padLeft - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="var(--text-secondary)"
                        fontSize="10"
                      >
                        {tick}
                      </text>
                    </g>
                  )
                })}

                {/* Smooth lines */}
                <path
                  d={buildPath(accPoints)}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
                <path
                  d={buildPath(wpmPoints)}
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="3"
                  style={{ filter: 'drop-shadow(0 0 6px var(--primary-soft))' }}
                />

                {/* Data points */}
                {accPoints.map((p, i) => (
                  <circle
                    key={`acc-${i}`}
                    cx={p.x}
                    cy={p.y}
                    r={hoveredIndex === i ? 5 : 3.5}
                    fill="#CBD5E1"
                    className="cursor-pointer transition-all"
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => setHoveredIndex(hoveredIndex === i ? null : i)}
                  />
                ))}
                {wpmPoints.map((p, i) => (
                  <g key={`wpm-${i}`}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={hoveredIndex === i ? 6 : 4}
                      fill="var(--primary)"
                      className="cursor-pointer transition-all"
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onClick={() => setHoveredIndex(hoveredIndex === i ? null : i)}
                    />
                    <text
                      x={p.x}
                      y={height - 8}
                      textAnchor="middle"
                      fill="var(--text-secondary)"
                      fontSize="10"
                    >
                      {new Date(p.data.completedAt).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                      })}
                    </text>
                  </g>
                ))}
              </svg>

              {hovered && (
                <div className="pointer-events-none absolute right-4 top-2 rounded-xl border border-[var(--primary)]/50 bg-[var(--surface)]/95 px-3.5 py-2.5 text-xs shadow-lg backdrop-blur-sm">
                  <p className="font-semibold text-[var(--text)]">
                    {new Date(hovered.completedAt).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                  <p className="mt-1 font-sport font-bold text-[var(--primary)]">
                    {hovered.wpm} WPM
                  </p>
                  <p className="text-[var(--text)]">{hovered.accuracy}% Accuracy</p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                    {hovered.track} · {hovered.duration}s · {hovered.difficulty}
                  </p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Right Summary Gauge */}
        <div className="flex flex-col items-center justify-center border-t border-[var(--border)] pt-4 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0">
          <Speedometer wpm={avgWpm} size="sm" />
          <div className="mt-1 text-center">
            <p className="font-sport text-xl font-bold italic text-[var(--text)]">
              {avgAcc}%
            </p>
            <p className="text-xs text-[var(--text-secondary)]">Avg Accuracy</p>
          </div>
        </div>
      </div>
    </section>
  )
}
