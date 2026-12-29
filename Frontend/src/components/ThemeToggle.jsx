import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-2 py-1 transition-colors hover:border-[var(--primary)]"
    >
      <Sun
        className={`h-3.5 w-3.5 transition-colors ${
          isDark ? 'text-amber-300/70' : 'text-amber-500'
        }`}
      />
      <span className="relative inline-flex h-5 w-9 items-center rounded-full bg-[var(--surface-muted)] p-0.5 border border-[var(--border)]">
        <span
          className={`h-3.5 w-3.5 rounded-full transition-transform duration-200 ${
            isDark
              ? 'translate-x-4 bg-[var(--primary)] shadow-[0_0_8px_var(--primary)]'
              : 'translate-x-0 bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.7)]'
          }`}
        />
      </span>
      <Moon
        className={`h-3.5 w-3.5 transition-colors ${
          isDark ? 'text-[var(--text-secondary)]' : 'text-slate-400'
        }`}
      />
    </button>
  )
}
