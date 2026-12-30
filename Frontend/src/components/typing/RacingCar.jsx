import { Flag } from 'lucide-react'

export default function RacingCar({ progress = 0, wpm = 0 }) {
  // Car moves ONLY based on actual typing progress (stops when user stops typing)
  const leftPercent = Math.min(92, Math.max(0, Math.round(progress * 92)))
  const speedRatio = Math.min(1, Math.max(0, wpm / 110))
  const trailWidth = Math.min(120, Math.round(speedRatio * 120))

  return (
    <div className="relative mx-auto w-full max-w-5xl px-2 pt-7 pb-1">
      {/* Track line */}
      <div className="relative h-2 w-full rounded-full bg-[var(--border)]">
        {/* Neon progress behind the car */}
        <div
          className="h-full rounded-full bg-[var(--primary)] transition-all duration-150 ease-out"
          style={{
            width: `${leftPercent + 4}%`,
            boxShadow: wpm > 0 ? '0 0 12px var(--primary)' : 'none',
          }}
        />

        {/* Forward-facing Sports Car SVG (nose points RIGHT) */}
        <div
          className="absolute -top-7 transition-all duration-150 ease-out"
          style={{ left: `${leftPercent}%` }}
        >
          {/* Rear Speed Trail (left) */}
          {wpm > 0 && (
            <div
              className="pointer-events-none absolute right-full top-1/2 h-2.5 -translate-y-1/2 rounded-full opacity-75 transition-all duration-200"
              style={{
                width: `${trailWidth}px`,
                background: 'linear-gradient(90deg, transparent 0%, var(--primary) 100%)',
              }}
              aria-hidden="true"
            />
          )}

          {/* Front Headlight Beam (right) */}
          <div
            className="pointer-events-none absolute left-full top-1/2 -ml-1 h-4 w-16 -translate-y-1/2 opacity-80"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,255,210,0.9) 0%, rgba(180,255,0,0.28) 45%, transparent 100%)',
              clipPath: 'polygon(0 38%, 100% 0, 100% 100%, 0 62%)',
            }}
            aria-hidden="true"
          />

          <svg
            viewBox="0 0 96 36"
            className="h-8 w-[84px] drop-shadow-[0_2px_8px_rgba(180,255,0,0.45)]"
            aria-hidden="true"
          >
            {/* Rear Spoiler (left) */}
            <path d="M5 10 L16 10 L14 14 L7 14 Z" fill="var(--text)" />
            <rect x="11" y="13" width="2.5" height="5" fill="var(--text)" />

            {/* Sleek Forward-Facing Body (tapered nose on RIGHT) */}
            <path
              d="M8 17 L24 15 L36 8 L58 8 L72 15 L88 18 L92 22 L90 26 L8 26 Z"
              fill="var(--primary)"
              stroke="#05080D"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Side Window / Cockpit */}
            <path
              d="M37 10 L56 10 L66 15 L34 15 Z"
              fill="#0F172A"
              opacity="0.9"
            />

            {/* Front Headlight (right nose) */}
            <ellipse cx="87" cy="20" rx="3.2" ry="2" fill="#FEF9C3" />

            {/* Tail Light (left rear) */}
            <rect x="8" y="18" width="3" height="3.5" rx="1" fill="#F43F5E" />

            {/* Wheels */}
            <circle cx="24" cy="26" r="6" fill="#0B0F14" stroke="var(--text-secondary)" strokeWidth="2" />
            <circle cx="24" cy="26" r="2.2" fill="var(--primary)" />
            <circle cx="71" cy="26" r="6" fill="#0B0F14" stroke="var(--text-secondary)" strokeWidth="2" />
            <circle cx="71" cy="26" r="2.2" fill="var(--primary)" />
          </svg>
        </div>

        {/* Finish Flag */}
        <div className="absolute -right-1 -top-6 text-[var(--text)]" aria-hidden="true">
          <Flag className="h-6 w-6 fill-[var(--text)]" />
        </div>
      </div>
    </div>
  )
}
