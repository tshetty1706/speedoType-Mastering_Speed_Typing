import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import TrackCard from './TrackCard'

export const DEFAULT_TRACKS = [
  {
    slug: 'random',
    title: 'Random Words',
    description: 'Quick reflexes and speed building',
    accent: 'green',
  },
  {
    slug: 'numbers',
    title: 'Numbers & Symbols',
    description: 'Precision and keyboard mastery',
    accent: 'orange',
  },
  {
    slug: 'poems',
    title: 'Poems',
    description: 'Rhythm-based typing practice',
    accent: 'purple',
  },
  {
    slug: 'quotes',
    title: 'Quotes',
    description: 'Short focused sprints',
    accent: 'cyan',
  },
  {
    slug: 'stories',
    title: 'Stories',
    description: 'Long-form endurance',
    accent: 'blue',
  },
  {
    slug: 'paragraphs',
    title: 'Paragraphs',
    description: 'Real-world practice',
    accent: 'teal',
  },
]

export default function TypingTracks({ tracks = DEFAULT_TRACKS }) {
  return (
    <section
      id="typing-tracks"
      aria-labelledby="typing-tracks-heading"
      className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex gap-1" aria-hidden="true">
              <span className="h-5 w-1.5 -skew-x-12 bg-[var(--primary)]" />
              <span className="h-5 w-1.5 -skew-x-12 bg-[var(--primary)]/70" />
            </span>
            <h2
              id="typing-tracks-heading"
              className="font-sport text-2xl font-bold italic text-[var(--text)] sm:text-3xl"
            >
              Typing Tracks
            </h2>
          </div>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Choose your track and hit the gas!
          </p>
        </div>

        <Link
          to="/test"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/70 bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:bg-[var(--primary)] hover:text-[var(--primary-contrast)] sm:text-sm"
        >
          <span>View All Tracks</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Responsive Track Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {tracks.map((track) => (
          <TrackCard key={track.slug} track={track} />
        ))}
      </div>
    </section>
  )
}
