import { Link } from 'react-router-dom'
import {
  Dices,
  Hash,
  BookOpen,
  Quote,
  Mountain,
  FileText,
  ArrowRight,
} from 'lucide-react'

const ICON_MAP = {
  random: Dices,
  numbers: Hash,
  poems: BookOpen,
  quotes: Quote,
  stories: Mountain,
  paragraphs: FileText,
}

const ACCENT_MAP = {
  green: {
    border: 'border-[#55D500]/70 hover:border-[#55D500]',
    glow: 'hover:shadow-[0_12px_28px_-6px_rgba(85,213,0,0.35)]',
    gradient: 'from-[#55D500]/30 via-[#55D500]/12 to-transparent',
    iconBg: 'bg-[#55D500]/20 text-[#55D500]',
    btn: 'border-[#55D500] text-[#55D500] group-hover:bg-[#55D500] group-hover:text-[#050709]',
  },
  orange: {
    border: 'border-orange-500/70 hover:border-orange-400',
    glow: 'hover:shadow-[0_12px_28px_-6px_rgba(249,115,22,0.35)]',
    gradient: 'from-orange-500/30 via-orange-500/12 to-transparent',
    iconBg: 'bg-orange-500/20 text-orange-400',
    btn: 'border-orange-500 text-orange-500 group-hover:bg-orange-500 group-hover:text-white',
  },
  purple: {
    border: 'border-purple-500/70 hover:border-purple-400',
    glow: 'hover:shadow-[0_12px_28px_-6px_rgba(168,85,247,0.35)]',
    gradient: 'from-purple-500/30 via-purple-500/12 to-transparent',
    iconBg: 'bg-purple-500/20 text-purple-400',
    btn: 'border-purple-500 text-purple-500 group-hover:bg-purple-500 group-hover:text-white',
  },
  cyan: {
    border: 'border-cyan-400/70 hover:border-cyan-300',
    glow: 'hover:shadow-[0_12px_28px_-6px_rgba(34,211,238,0.35)]',
    gradient: 'from-cyan-400/30 via-cyan-400/12 to-transparent',
    iconBg: 'bg-cyan-400/20 text-cyan-400',
    btn: 'border-cyan-400 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-[#050709]',
  },
  blue: {
    border: 'border-blue-500/70 hover:border-blue-400',
    glow: 'hover:shadow-[0_12px_28px_-6px_rgba(59,130,246,0.35)]',
    gradient: 'from-blue-500/30 via-blue-500/12 to-transparent',
    iconBg: 'bg-blue-500/20 text-blue-400',
    btn: 'border-blue-500 text-blue-500 group-hover:bg-blue-500 group-hover:text-white',
  },
  teal: {
    border: 'border-teal-400/70 hover:border-teal-300',
    glow: 'hover:shadow-[0_12px_28px_-6px_rgba(45,212,191,0.35)]',
    gradient: 'from-teal-400/30 via-teal-400/12 to-transparent',
    iconBg: 'bg-teal-400/20 text-teal-400',
    btn: 'border-teal-400 text-teal-400 group-hover:bg-teal-400 group-hover:text-[#050709]',
  },
}

export default function TrackCard({ track }) {
  const accent = ACCENT_MAP[track.accent] || ACCENT_MAP.green
  const Icon = ICON_MAP[track.slug] || FileText

  return (
    <Link
      to={`/test?track=${encodeURIComponent(track.slug)}`}
      className={`track-card group flex flex-col overflow-hidden rounded-2xl border ${accent.border} ${accent.glow}`}
    >
      {/* Upper illustration banner */}
      <div
        className={`relative flex h-24 items-center justify-center bg-gradient-to-br ${accent.gradient} border-b border-[var(--border)]/60`}
      >
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110 ${accent.iconBg}`}
        >
          {track.slug === 'numbers' ? (
            <span className="font-sport text-xl font-bold italic">123</span>
          ) : (
            <Icon className="h-7 w-7" />
          )}
        </div>
      </div>

      {/* Bottom content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="text-sm font-bold text-[var(--text)] sm:text-[15px]">
            {track.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            {track.description}
          </p>
        </div>

        <div className="mt-4 flex justify-end">
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors duration-200 ${accent.btn}`}
            aria-hidden="true"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}
