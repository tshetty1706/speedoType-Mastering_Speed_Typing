import { Link } from 'react-router-dom'
import {
  Dices,
  BookOpen,
  Quote,
  Mountain,
  FileText,
  ArrowRight,
} from 'lucide-react'
import FooterBanner from '../components/FooterBanner'

const STATIC_TRACKS = [
  {
    slug: 'random',
    title: 'Random Words',
    description: 'Quick reflexes and speed building',
    tags: ['Sprint', 'Speed'],
    accent: 'green',
    icon: Dices,
  },
  {
    slug: 'numbers',
    title: 'Numbers & Symbols',
    description: 'Precision and keyboard mastery',
    tags: ['Accuracy', 'Symbols'],
    accent: 'orange',
    icon: null,
  },
  {
    slug: 'poems',
    title: 'Poems',
    description: 'Rhythm-based typing practice',
    tags: ['Flow', 'Rhythm'],
    accent: 'purple',
    icon: BookOpen,
  },
  {
    slug: 'quotes',
    title: 'Quotes',
    description: 'Short focused sprints',
    tags: ['Short', 'Focused'],
    accent: 'cyan',
    icon: Quote,
  },
  {
    slug: 'stories',
    title: 'Stories',
    description: 'Long-form endurance',
    tags: ['Endurance', '5–10 min'],
    accent: 'blue',
    icon: Mountain,
  },
  {
    slug: 'paragraphs',
    title: 'Paragraphs',
    description: 'Real-world practice',
    tags: ['Standard', 'Mixed'],
    accent: 'teal',
    icon: FileText,
  },
]

const ACCENT_STYLES = {
  green: {
    border: 'border-[#55D500]/75 hover:border-[#B4FF00]',
    glow: 'hover:shadow-[0_14px_34px_-8px_rgba(180,255,0,0.35)]',
    gradient: 'from-[#55D500]/30 via-[#55D500]/10 to-transparent',
    iconColor: 'text-[#B4FF00]',
    tag: 'border-[#55D500]/45 bg-[#55D500]/15 text-[#7AE82E]',
    arrow: 'border-[#55D500] text-[#7AE82E] group-hover:bg-[#55D500] group-hover:text-[#050709]',
  },
  orange: {
    border: 'border-orange-500/75 hover:border-orange-400',
    glow: 'hover:shadow-[0_14px_34px_-8px_rgba(249,115,22,0.35)]',
    gradient: 'from-orange-500/30 via-orange-500/10 to-transparent',
    iconColor: 'text-orange-400',
    tag: 'border-orange-500/45 bg-orange-500/15 text-orange-400',
    arrow: 'border-orange-500 text-orange-400 group-hover:bg-orange-500 group-hover:text-white',
  },
  purple: {
    border: 'border-purple-500/75 hover:border-purple-400',
    glow: 'hover:shadow-[0_14px_34px_-8px_rgba(168,85,247,0.35)]',
    gradient: 'from-purple-500/30 via-purple-500/10 to-transparent',
    iconColor: 'text-purple-400',
    tag: 'border-purple-500/45 bg-purple-500/15 text-purple-300',
    arrow: 'border-purple-500 text-purple-400 group-hover:bg-purple-500 group-hover:text-white',
  },
  cyan: {
    border: 'border-cyan-400/75 hover:border-cyan-300',
    glow: 'hover:shadow-[0_14px_34px_-8px_rgba(34,211,238,0.35)]',
    gradient: 'from-cyan-400/30 via-cyan-400/10 to-transparent',
    iconColor: 'text-cyan-400',
    tag: 'border-cyan-400/45 bg-cyan-400/15 text-cyan-300',
    arrow: 'border-cyan-400 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-[#050709]',
  },
  blue: {
    border: 'border-blue-500/75 hover:border-blue-400',
    glow: 'hover:shadow-[0_14px_34px_-8px_rgba(59,130,246,0.35)]',
    gradient: 'from-blue-500/30 via-blue-500/10 to-transparent',
    iconColor: 'text-blue-400',
    tag: 'border-blue-500/45 bg-blue-500/15 text-blue-300',
    arrow: 'border-blue-500 text-blue-400 group-hover:bg-blue-500 group-hover:text-white',
  },
  teal: {
    border: 'border-teal-400/75 hover:border-teal-300',
    glow: 'hover:shadow-[0_14px_34px_-8px_rgba(45,212,191,0.35)]',
    gradient: 'from-teal-400/30 via-teal-400/10 to-transparent',
    iconColor: 'text-teal-400',
    tag: 'border-teal-400/45 bg-teal-400/15 text-teal-300',
    arrow: 'border-teal-400 text-teal-400 group-hover:bg-teal-400 group-hover:text-[#050709]',
  },
}

export default function Tracks() {
  return (
    <main className="relative overflow-hidden">
      {/* Subtle racing checkered & stripe accents */}
      <div
        className="checker-pattern pointer-events-none absolute right-0 top-0 hidden h-56 w-56 opacity-35 lg:block"
        style={{
          maskImage: 'radial-gradient(circle at top right, black 20%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(circle at top right, black 20%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="checker-pattern pointer-events-none absolute bottom-0 left-0 hidden h-48 w-48 opacity-25 lg:block"
        style={{
          maskImage: 'radial-gradient(circle at bottom left, black 20%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(circle at bottom left, black 20%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <section className="relative mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        {/* Heading */}
        <div className="mb-7">
          <div className="flex items-center gap-2.5">
            <span className="flex gap-1" aria-hidden="true">
              <span className="h-6 w-1.5 -skew-x-12 bg-[var(--primary)]" />
              <span className="h-6 w-1.5 -skew-x-12 bg-[var(--primary)]/70" />
            </span>
            <h1 className="font-sport text-3xl font-bold italic text-[var(--text)] sm:text-4xl">
              Select Your Track
            </h1>
          </div>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Choose a mode, dial in your difficulty, and hit the gas!
          </p>
        </div>

        {/* Static 2×3 Track Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STATIC_TRACKS.map((track) => {
            const style = ACCENT_STYLES[track.accent]
            const Icon = track.icon
            return (
              <Link
                key={track.slug}
                to={`/test?track=${encodeURIComponent(track.slug)}`}
                className={`track-card group flex flex-col overflow-hidden rounded-2xl border ${style.border} ${style.glow}`}
              >
                {/* Upper Illustration Area */}
                <div
                  className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${style.gradient} sm:h-40`}
                >
                  {track.slug === 'numbers' ? (
                    <span
                      className={`font-sport text-6xl font-bold italic tracking-tight transition-transform duration-200 group-hover:scale-110 ${style.iconColor}`}
                    >
                      123
                    </span>
                  ) : (
                    <Icon
                      className={`h-20 w-20 transition-transform duration-200 group-hover:scale-110 ${style.iconColor}`}
                      strokeWidth={1.75}
                    />
                  )}
                </div>

                {/* Bottom Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="text-lg font-bold text-[var(--text)]">
                      {track.title}
                    </h2>
                    <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
                      {track.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      {track.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${style.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${style.arrow}`}
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <FooterBanner />
    </main>
  )
}
