import { Link } from 'react-router-dom'
import {
  RotateCcw,
  ArrowLeftRight,
  BarChart3,
  Target,
  Clock,
  Keyboard,
  CheckCircle2,
  XCircle,
  Gauge,
  FileText,
} from 'lucide-react'
import Speedometer from '../typing/Speedometer'

export default function TestResultView({
  result,
  expectedText,
  typedText,
  isAuthenticated,
  onRestart,
  onChangeTrack,
}) {
  const chars = expectedText.split('')

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-sport inline-flex items-center gap-3 text-3xl font-bold italic text-[var(--text)] sm:text-4xl">
          <span aria-hidden="true">🏁</span>
          <span>
            Test <span className="text-[var(--primary)]">Complete!</span>
          </span>
        </h1>
      </div>

      {/* Main Gauge + Accuracy & Time Wings */}
      <div className="mt-6 grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <div className="mx-auto flex w-48 items-center justify-center gap-3 rounded-2xl border border-[var(--primary)]/45 bg-[var(--surface)] px-5 py-4 shadow-md md:mr-0">
          <Target className="h-7 w-7 text-[var(--primary)]" />
          <div>
            <p className="font-sport text-2xl font-bold italic leading-none text-[var(--primary)]">
              {result.accuracy}%
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">Accuracy</p>
          </div>
        </div>

        <Speedometer wpm={result.wpm} size="lg" showFlag />

        <div className="mx-auto flex w-48 items-center justify-center gap-3 rounded-2xl border border-[var(--primary)]/45 bg-[var(--surface)] px-5 py-4 shadow-md md:ml-0">
          <Clock className="h-7 w-7 text-[var(--primary)]" />
          <div>
            <p className="font-sport text-2xl font-bold italic leading-none text-[var(--primary)]">
              {result.duration}s
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">Time</p>
          </div>
        </div>
      </div>

      {/* 4-Column Statistics Strip */}
      <div className="stats-strip mt-8 grid grid-cols-2 divide-y divide-[var(--border)] overflow-hidden rounded-2xl lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        <div className="flex items-center gap-3 px-5 py-4">
          <Keyboard className="h-6 w-6 shrink-0 text-[var(--primary)]" />
          <div>
            <p className="font-sport text-xl font-bold italic text-[var(--text)]">
              {result.totalWords}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">Total Words</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-5 py-4">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-[var(--primary)]" />
          <div>
            <p className="font-sport text-xl font-bold italic text-[var(--text)]">
              {result.correctWords}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">Correct Words</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-5 py-4">
          <XCircle className="h-6 w-6 shrink-0 text-rose-500" />
          <div>
            <p className="font-sport text-xl font-bold italic text-[var(--text)]">
              {result.incorrectWords}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">Incorrect Words</p>
          </div>
        </div>

        <div className="flex items-center gap-3 px-5 py-4">
          <Gauge className="h-6 w-6 shrink-0 text-[var(--primary)]" />
          <div>
            <p className="font-sport text-xl font-bold italic text-[var(--text)]">
              {result.bestWpm}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">Best WPM (This Test)</p>
          </div>
        </div>
      </div>

      {/* Typing Preview Card */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-5 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
            <FileText className="h-4 w-4 text-[var(--primary)]" />
            <span>Typing Preview</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[var(--primary)]" />
              Correct
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" />
              Incorrect
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[var(--text-secondary)]/40" />
              Unattempted
            </span>
          </div>
        </div>

        <div className="max-h-48 overflow-y-auto px-5 py-4 font-mono text-sm leading-7 sm:text-base">
          {chars.map((char, index) => {
            const isTyped = index < typedText.length
            const isCorrect = isTyped && typedText[index] === char
            const colorClass = !isTyped
              ? 'text-[var(--text-secondary)]/55'
              : isCorrect
              ? 'text-[var(--primary)]'
              : 'text-rose-500'
            return (
              <span key={index} className={colorClass}>
                {char}
              </span>
            )
          })}
        </div>
      </div>

      {/* Guest Notice */}
      {!isAuthenticated && (
        <p className="mt-4 text-center text-xs text-[var(--text-secondary)]">
          Guest mode: this race was not saved to history.{' '}
          <Link to="/signin" className="font-semibold text-[var(--primary)] hover:underline">
            Sign in
          </Link>{' '}
          to save your progress and track stats!
        </p>
      )}

      {/* Action Buttons */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-7 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <RotateCcw className="h-4 w-4" />
          <span className="flex flex-col items-start leading-tight">
            <span>Restart</span>
            <span className="text-[10px] font-normal text-[var(--text-secondary)]">esc</span>
          </span>
        </button>

        <button
          type="button"
          onClick={onChangeTrack}
          className="btn-primary-glow inline-flex items-center gap-2.5 rounded-full px-8 py-3 text-sm font-bold"
        >
          <ArrowLeftRight className="h-4 w-4" />
          <span className="flex flex-col items-start leading-tight">
            <span>Change Track</span>
            <span className="text-[10px] font-normal opacity-80">ctrl + shift</span>
          </span>
        </button>

        <Link
          to={isAuthenticated ? '/stats' : '/signin'}
          className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-7 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
        >
          <BarChart3 className="h-4 w-4" />
          <span>View Stats</span>
        </Link>
      </div>
    </div>
  )
}
