export default function Speedometer({ wpm = 0, maxWpm = 120, size = 'md', showFlag = false }) {
  const segments = 18
  const clamped = Math.min(maxWpm, Math.max(0, wpm))
  const activeCount = Math.round((clamped / maxWpm) * segments)

  const cx = 120
  const cy = 112
  const radius = 92
  const startAngle = -195
  const endAngle = 15
  const totalSpan = endAngle - startAngle
  const step = totalSpan / segments
  const gap = 3

  const polar = (angleDeg, r) => {
    const rad = (angleDeg * Math.PI) / 180
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    }
  }

  const arcPath = (a1, a2, r) => {
    const p1 = polar(a1, r)
    const p2 = polar(a2, r)
    const largeArc = a2 - a1 > 180 ? 1 : 0
    return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${largeArc} 1 ${p2.x} ${p2.y}`
  }

  const wrapperWidth = size === 'lg' ? 'w-64 sm:w-72' : 'w-56 sm:w-64'

  return (
    <div className={`relative mx-auto ${wrapperWidth}`}>
      <svg viewBox="0 0 240 132" className="w-full overflow-visible" aria-label={`Speedometer ${wpm} WPM`}>
        {Array.from({ length: segments }).map((_, i) => {
          const a1 = startAngle + i * step + gap / 2
          const a2 = startAngle + (i + 1) * step - gap / 2
          const isActive = i < activeCount
          return (
            <path
              key={i}
              d={arcPath(a1, a2, radius)}
              fill="none"
              stroke={isActive ? 'var(--primary)' : 'var(--border)'}
              strokeWidth="12"
              strokeLinecap="butt"
              className="transition-colors duration-200"
              style={
                isActive
                  ? { filter: 'drop-shadow(0 0 6px var(--primary-soft))' }
                  : undefined
              }
            />
          )
        })}
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-2 flex flex-col items-center justify-center">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
          wpm
        </span>
        <span className="font-sport text-4xl font-bold italic leading-none text-[var(--primary)] sm:text-5xl">
          {wpm}
        </span>
        {showFlag && (
          <span className="mt-1 text-xs text-[var(--text-secondary)]" aria-hidden="true">
            🏁
          </span>
        )}
      </div>
    </div>
  )
}
