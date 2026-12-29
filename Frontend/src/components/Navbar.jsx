import { useEffect, useRef, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Home, BarChart3, CarFront, Info, Menu, X, LogOut, LogIn, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import ThemeToggle from './ThemeToggle'

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/stats', label: 'Stats', icon: BarChart3 },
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
  const { user, isAuthenticated, loginWithGoogle, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const avatarLetter = user?.name ? user.name.charAt(0).toUpperCase() : 'T'

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--navbar-bg)] backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: Brand Logo */}
        <Link to="/" className="flex items-center gap-2 focus:outline-none">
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

        {/* Right: Theme Toggle + Avatar + Mobile Menu */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-label="User menu"
              aria-expanded={profileOpen}
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--primary)]/80 bg-[var(--surface-elevated)] text-sm font-bold text-[var(--text)] transition-transform hover:scale-105"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name || 'User avatar'}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>{avatarLetter}</span>
              )}
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl">
                {isAuthenticated ? (
                  <>
                    <div className="border-b border-[var(--border)] px-3 py-2">
                      <p className="truncate text-sm font-semibold text-[var(--text)]">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-[var(--text-secondary)]">
                        {user.email}
                      </p>
                    </div>
                    <Link
                      to="/stats"
                      onClick={() => setProfileOpen(false)}
                      className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--surface-muted)]"
                    >
                      <User className="h-4 w-4 text-[var(--primary)]" />
                      My Stats
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false)
                        logout()
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-500 hover:bg-[var(--surface-muted)]"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false)
                      loginWithGoogle()
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-muted)]"
                  >
                    <LogIn className="h-4 w-4 text-[var(--primary)]" />
                    Sign in with Google
                  </button>
                )}
              </div>
            )}
          </div>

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
