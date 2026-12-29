import { Link } from 'react-router-dom'
import { Play, Compass } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import heroLight from '../assets/HeroLight.png'
import heroDark from '../assets/HeroDark.png'

export default function HeroSection() {
  const { isDark } = useTheme()
  const heroBg = isDark ? heroDark : heroLight

  const handleExploreClick = () => {
    const el = document.getElementById('typing-tracks')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      className="relative overflow-hidden border-b border-[var(--border)]"
      aria-label="SpeedoType Hero"
    >
      {/* Background Hero Image (car, track, skyline, speedometer already included) */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat transition-[background-image] duration-300"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundPosition: 'right center',
        }}
        aria-hidden="true"
      />

      {/* Subtle left-side readability gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, var(--hero-overlay-start) 0%, var(--hero-overlay-mid) 38%, var(--hero-overlay-end) 68%)',
        }}
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative mx-auto flex min-h-[380px] sm:min-h-[430px] lg:min-h-[470px] max-w-[1440px] items-center px-4 py-12 sm:px-6 lg:px-10">
        <div className="max-w-xl">
          {/* Small green badge */}
          <div className="animate-hero-in inline-flex items-center gap-2">
            <span className="font-sport -skew-x-12 rounded-sm bg-[var(--primary)] px-3 py-1 text-[11px] font-bold italic uppercase tracking-wider text-[var(--primary-contrast)] sm:text-xs">
              Race With Your Fingers
            </span>
            <span className="flex gap-1" aria-hidden="true">
              <span className="h-4 w-1.5 -skew-x-12 bg-[var(--primary)]/85" />
              <span className="h-4 w-1.5 -skew-x-12 bg-[var(--primary)]/50" />
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="animate-hero-in-delay speed-streaks mt-4 font-sport text-5xl font-bold italic leading-[0.95] tracking-tight sm:text-6xl lg:text-[4.6rem]">
            <span className="text-[var(--text)]">Speedo</span>
            <span className="text-[var(--primary)]">Type</span>
          </h1>

          {/* Tagline */}
          <p className="animate-hero-in-delay mt-3 font-sport text-2xl font-bold italic sm:text-3xl">
            <span className="text-[var(--text)]">Type </span>
            <span className="text-[var(--primary)]">Faster.</span>
            <span className="text-[var(--text)]"> Go </span>
            <span className="text-[var(--primary)]">Further.</span>
          </p>

          {/* Description */}
          <p className="animate-hero-in-delay-2 mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            A thrilling typing experience inspired by racing. Test your speed, improve your skills,
            and set new records!
          </p>

          {/* CTA Buttons */}
          <div className="animate-hero-in-delay-2 mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              to="/test"
              className="btn-primary-glow inline-flex items-center gap-2.5 rounded-full px-7 py-3 text-sm font-bold sm:text-base"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Start Your Race</span>
            </Link>

            <button
              type="button"
              onClick={handleExploreClick}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/75 px-6 py-3 text-sm font-semibold text-[var(--text)] backdrop-blur-sm transition-all hover:border-[var(--primary)] hover:text-[var(--primary)] sm:text-base"
            >
              <Compass className="h-4 w-4" />
              <span>Explore Tracks</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
