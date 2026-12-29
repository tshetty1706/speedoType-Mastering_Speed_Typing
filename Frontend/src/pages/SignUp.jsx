import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react'
import AuthLayout from '../components/AuthLayout'
import { authApi } from '../services/api'
import { useAuth } from '../context/AuthContext'

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.27a12 12 0 0 0 0 10.8l4.01-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.6l4.01 3.1c.95-2.84 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  )
}

export default function SignUp() {
  const navigate = useNavigate()
  const { completeLogin, loginWithGoogle } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const handleRegister = async (e) => {
    e.preventDefault()
    setMessage(null)

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage({ type: 'error', text: 'Please enter a valid email address.' })
      return
    }
    if (password.length < 8) {
      setMessage({ type: 'error', text: 'Password must be at least 8 characters long.' })
      return
    }
    if (!acceptTerms) {
      setMessage({
        type: 'error',
        text: 'Please agree to the Terms & Privacy Policy.',
      })
      return
    }

    setLoading(true)
    try {
      const { data } = await authApi.register({
        email: email.trim(),
        password,
        acceptTerms,
      })
      completeLogin(data.user, data.isFirstLogin)
      navigate('/tracks')
    } catch (error) {
      setMessage({
        type: 'error',
        text:
          error?.response?.data?.message ||
          "We couldn't create your account with these details. Try signing in.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      headingTop="Join"
      headingHighlight="Race"
      description="Create your account to track speed, unlock cars, and climb the leaderboard."
    >
      <form onSubmit={handleRegister} className="space-y-3">
        {/* Form Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-sport text-2xl font-bold italic text-[var(--text)]">
            Create Account
          </h2>
          <span className="font-sport rounded-md border border-[var(--primary)]/35 bg-[var(--primary-soft)] px-2.5 py-1 text-[11px] font-semibold italic text-[var(--primary)]">
            Racer Registration //
          </span>
        </div>

        {/* Reserved Notification Slot (prevents layout shift) */}
        <div className="flex min-h-[38px] items-center">
          <div
            role="alert"
            aria-live="polite"
            className={`w-full rounded-lg border px-3.5 py-2 text-xs leading-snug transition-opacity duration-200 sm:text-sm ${
              message ? 'opacity-100' : 'pointer-events-none opacity-0'
            } ${
              message?.type === 'error'
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-400'
                : 'border-[var(--primary)]/40 bg-[var(--primary-soft)] text-[var(--primary)]'
            }`}
          >
            {message?.text || '\u00A0'}
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="signup-email"
            className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
          >
            Email Address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              id="signup-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] py-2.5 pl-10 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--text-secondary)]/60 outline-none transition-colors focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/25"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="signup-password"
            className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] py-2.5 pl-10 pr-10 text-sm text-[var(--text)] placeholder:text-[var(--text-secondary)]/60 outline-none transition-colors focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/25"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Terms */}
        <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[var(--text-secondary)]">
          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className="h-4 w-4 rounded border-[var(--border)] accent-[var(--primary)]"
          />
          <span>
            I agree to the{' '}
            <Link to="/about" className="font-semibold text-[var(--primary)] hover:underline">
              Terms
            </Link>{' '}
            &amp;{' '}
            <Link to="/about" className="font-semibold text-[var(--primary)] hover:underline">
              Privacy Policy
            </Link>
          </span>
        </label>

        {/* Primary Button */}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary-glow flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-sport text-sm font-bold italic uppercase tracking-wide disabled:cursor-not-allowed disabled:opacity-55"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" aria-label="Creating account" />
          ) : (
            <>
              <span>Create Account</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        {/* Divider */}
        <div className="relative flex items-center py-1">
          <span className="flex-1 border-t border-[var(--border)]" />
          <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            OR
          </span>
          <span className="flex-1 border-t border-[var(--border)]" />
        </div>

        {/* Google Button */}
        <button
          type="button"
          onClick={loginWithGoogle}
          className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-4 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)]"
        >
          <GoogleIcon />
          <span>Continue with Google</span>
        </button>

        {/* Footer */}
        <p className="pt-1 text-center text-xs text-[var(--text-secondary)]">
          Already have an account?{' '}
          <Link to="/signin" className="font-semibold text-[var(--primary)] hover:underline">
            Sign In
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
