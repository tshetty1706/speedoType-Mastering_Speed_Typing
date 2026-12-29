import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import ThemeToggle from './ThemeToggle'
import heroLight from '../assets/HeroLight.png'
import heroDark from '../assets/HeroDark.png'

function SpeedometerLogo() {
  return (
    <svg
      viewBox="0 0 64 40"
      className="h-9 w-12 shrink-0"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M6 34C6 19.64 17.64 8 32 8C46.36 8 58 19.64 58 34"
        stroke="var(--primary)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="10 4"
      />
      <path
        d="M12 34C12 22.95 20.95 14 32 14C43.05 14 52 22.95 52 34"
        stroke="var(--text-secondary)"
        strokeOpacity="0.35"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M32 32L46 19"
        stroke="var(--primary)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="4" fill="var(--text)" stroke="var(--primary)" strokeWidth="2" />
    </svg>
  )
}

export default function AuthLayout({
  headingTop,
  headingHighlight,
  description,
  children,
}) {
  const { isDark } = useTheme()
  const bgImage = isDark ? heroDark : heroLight

  return (
    <div
      className={`min-h-screen w-full lg:grid lg:h-screen lg:grid-cols-[54%_46%] lg:overflow-hidden ${
        isDark ? 'bg-[#080B10]' : 'bg-[#F4F7FB]'
      } text-[var(--text)] transition-colors duration-200`}
    >
      {/* Left Section – Racing Visual */}
      <div className="relative flex min-h-[240px] flex-col justify-between overflow-hidden p-6 sm:p-10 lg:h-full lg:min-h-0">
        {/* Tuned Hero Background */}
        <div
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundPosition: '76% 62%',
          }}
          aria-hidden="true"
        />

        {/* Readability Overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'linear-gradient(125deg, rgba(8,11,16,0.92) 0%, rgba(8,11,16,0.62) 48%, rgba(8,11,16,0.22) 100%)'
              : 'linear-gradient(125deg, rgba(244,247,251,0.94) 0%, rgba(244,247,251,0.65) 48%, rgba(244,247,251,0.18) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Top-left Branding */}
        <div className="relative z-10 flex items-start justify-between gap-4">
          <Link to="/" className="inline-flex flex-col gap-1 focus:outline-none">
            <span className="font-sport inline-flex w-fit -skew-x-12 rounded-sm bg-[var(--primary)] px-2.5 py-0.5 text-[10px] font-bold italic uppercase tracking-wider text-[var(--primary-contrast)] sm:text-[11px]">
              // Race With Your Fingers
            </span>
            <div className="flex items-center gap-2">
              <SpeedometerLogo />
              <span className="font-sport text-2xl font-bold italic tracking-tight sm:text-3xl">
                <span className="text-[var(--text)]">Speedo</span>
                <span className="text-[var(--primary)]">Type</span>
              </span>
            </div>
          </Link>

          <div className="lg:hidden">
            <ThemeToggle />
          </div>
        </div>

        {/* Middle Left Headline */}
        <div className="relative z-10 my-8 max-w-md lg:my-0 lg:-mt-20">
          <h1 className="font-sport text-4xl font-bold italic leading-[1.02] tracking-tight sm:text-5xl xl:text-6xl">
            <span className="block text-[var(--text)]">{headingTop}</span>
            <span className="block">
              <span className="text-[var(--text)]">the </span>
              <span className="text-[var(--primary)]">{headingHighlight}</span>
            </span>
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {description}
          </p>
        </div>

        {/* Bottom Racing Decorations */}
        <div className="relative z-10 flex h-8 items-end justify-between border-b border-[var(--primary)]/30 pb-1">
          <div
            className="checker-pattern h-6 w-28 opacity-75"
            style={{
              maskImage: 'linear-gradient(to right, black 40%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, black 40%, transparent 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="racing-stripes h-5 w-16 opacity-90"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Right Section – Centered Auth Card */}
      <div className="relative flex flex-col px-4 py-6 sm:px-8 lg:h-full lg:overflow-y-auto lg:px-12 lg:py-6">
        <div className="hidden w-full justify-end pb-4 lg:flex">
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div
            className={`box-border flex w-full max-w-[440px] flex-col rounded-2xl border p-6 sm:p-7 ${
              isDark
                ? 'border-[#B4FF00]/45 bg-[#11161D]/90 shadow-[0_0_40px_-10px_rgba(180,255,0,0.22),0_20px_50px_rgba(0,0,0,0.65)]'
                : 'border-[#55D500]/55 bg-white shadow-[0_0_32px_-12px_rgba(85,213,0,0.3),0_18px_40px_rgba(15,23,42,0.08)]'
            } backdrop-blur-md`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
