import { useEffect, useRef, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import {
  Home,
  Flag,
  CarFront,
  Info,
  Menu,
  X,
  LogOut,
  User,
  Trophy,
  Target,
  BarChart3,
  Settings,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { statsApi } from '../services/api'
import ThemeToggle from './ThemeToggle'

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/tracks', label: 'Tracks', icon: Flag },
  { to: '/garage', label: 'Garage', icon: CarFront },
  { to: '/about', label: 'About', icon: Info },
]

function SpeedometerLogo() {
  return (
    <svg
      viewBox="0 0 64 40"
      className="h-8 w-12 shrink-0"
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

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [miniStats, setMiniStats] = useState({ bestSpeed: 0, bestAccuracy: 0, totalRaces: 0 })
  const dropdownRef = useRef(null)

  useEffect(() => {
    if (!isAuthenticated || !profileOpen) return
    let active = true
    statsApi
      .getMyStats()
      .then(({ data }) => {
        if (active && data) {
          setMiniStats({
            bestSpeed: data.bestSpeed ?? 0,
            bestAccuracy: data.bestAccuracy ?? 0,
            totalRaces: data.totalRaces ?? 0,
          })
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [isAuthenticated, profileOpen])

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const avatarLetter = user?.username
    ? user.username.charAt(0).toUpperCase()
    : user?.email
    ? user.email.charAt(0).toUpperCase()
    : 'T'

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--navbar-bg)] backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: Brand Logo */}
        <Link to={isAuthenticated ? '/tracks' : '/'} className="flex items-center gap-2 focus:outline-none">
          <SpeedometerLogo />
          <span className="font-sport text-2xl font-bold italic tracking-tight">
            <span className="text-[var(--text)]">Speedo</span>
            <span className="text-[var(--primary)]">Type</span>
          </span>
        </Link>

        {/* Center: Desktop Nav Links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `group relative flex h-16 items-center gap-2 px-1 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-[var(--primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full bg-[var(--primary)] transition-transform duration-200 ${
                      isActive
                        ? 'scale-x-100 shadow-[0_0_10px_var(--primary)]'
                        : 'scale-x-0 group-hover:scale-x-50'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Theme Toggle + Auth/Avatar + Mobile Menu */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {isAuthenticated ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-label="User menu"
                aria-expanded={profileOpen}
                className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--primary)]/80 bg-[var(--surface-elevated)] text-sm font-bold text-[var(--text)] transition-transform hover:scale-105"
              >
                <span>{avatarLetter}</span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2.5 w-72 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
                  {/* Profile Header (no Pro Racer tag / level) */}
                  <div className="flex items-center gap-3.5 px-4 pt-4 pb-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] border border-[var(--primary)]/50 font-sport text-xl font-bold text-[var(--primary)]">
                      {avatarLetter}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[var(--text)]">
                        {user.username || 'Racer'}
                      </p>
                      <p className="truncate text-xs text-[var(--text-secondary)]">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  {/* 3-Column Mini Stats Box */}
                  <div className="mx-3 mb-3 grid grid-cols-3 divide-x divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] py-2.5 text-center">
                    <div className="px-1">
                      <Trophy className="mx-auto h-4 w-4 text-[var(--primary)]" />
                      <p className="mt-1 font-sport text-xs font-bold text-[var(--text)]">
                        {miniStats.bestSpeed} WPM
                      </p>
                      <p className="text-[10px] text-[var(--text-secondary)]">Best Speed</p>
                    </div>
                    <div className="px-1">
                      <Target className="mx-auto h-4 w-4 text-[var(--primary)]" />
                      <p className="mt-1 font-sport text-xs font-bold text-[var(--text)]">
                        {miniStats.bestAccuracy}%
                      </p>
                      <p className="text-[10px] text-[var(--text-secondary)]">Accuracy</p>
                    </div>
                    <div className="px-1">
                      <BarChart3 className="mx-auto h-4 w-4 text-[var(--primary)]" />
                      <p className="mt-1 font-sport text-xs font-bold text-[var(--text)]">
                        {miniStats.totalRaces}
                      </p>
                      <p className="text-[10px] text-[var(--text-secondary)]">Races</p>
                    </div>
                  </div>

                  {/* Menu Links (no Garage & Skins) */}
                  <div className="border-t border-[var(--border)] px-2 py-2 space-y-0.5">
                    <Link
                      to="/stats"
                      onClick={() => setProfileOpen(false)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-muted)]"
                    >
                      <User className="h-4 w-4 text-[var(--text-secondary)]" />
                      <span>My Profile</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setProfileOpen(false)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-muted)]"
                    >
                      <Flag className="h-4 w-4 text-[var(--text-secondary)]" />
                      <span>Race History</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfileOpen(false)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-muted)]"
                    >
                      <Settings className="h-4 w-4 text-[var(--text-secondary)]" />
                      <span>Settings</span>
                    </button>
                  </div>

                  {/* Sign Out */}
                  <div className="border-t border-[var(--border)] px-2 py-2">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false)
                        logout()
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-rose-500 hover:bg-[var(--surface-muted)]"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/signin"
                className="rounded-full border border-[var(--border)] px-4 py-1.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] sm:text-sm"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="btn-primary-glow rounded-full px-4 py-1.5 text-xs font-bold sm:text-sm"
              >
                Sign Up
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[var(--primary-soft)] text-[var(--primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
