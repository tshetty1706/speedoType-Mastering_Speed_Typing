import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { RotateCcw, ArrowLeftRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import ThemeToggle from '../components/ThemeToggle'
import { typingApi } from '../services/api'
import { generateTestContent } from '../utils/contentSelector'
import {
  calculateAccuracy,
  calculateWpm,
  computeCharStats,
  computeWordStats,
} from '../utils/typingCalculator'
import { useRaceAudio } from '../hooks/useRaceAudio'
import { useTypingSettings } from '../hooks/useTypingSettings'
import TypingSettings from '../components/typing/TypingSettings'
import Speedometer from '../components/typing/Speedometer'
import RacingCar from '../components/typing/RacingCar'
import TypingViewport from '../components/typing/TypingViewport'
import TestResultView from '../components/results/TestResultView'

function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function TypingTest() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { user, isAuthenticated } = useAuth()

  const { settings, updateSetting } = useTypingSettings()
  const track = searchParams.get('track') || settings.track || 'random'

  const { difficulty, duration, textCase, punctuation, soundEnabled } = settings
  const setDifficulty = (v) => updateSetting('difficulty', v)
  const setDuration = (v) => updateSetting('duration', v)
  const setTextCase = (v) => updateSetting('textCase', v)
  const setPunctuation = (v) => updateSetting('punctuation', v)
  const setSoundEnabled = (v) => updateSetting('soundEnabled', v)

  const [expectedText, setExpectedText] = useState('')
  const [typedText, setTypedText] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'running' | 'finished'
  const [timeLeft, setTimeLeft] = useState(60)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [liveWpm, setLiveWpm] = useState(0)
  const [bestWpm, setBestWpm] = useState(0)
  const [liveAccuracy, setLiveAccuracy] = useState(100)
  const [isFocused, setIsFocused] = useState(true)
  const [finalResult, setFinalResult] = useState(null)

  const inputRef = useRef(null)
  const startTimeRef = useRef(null)
  const savedRef = useRef(false)
  const previousTextRef = useRef('')
  const totalKeystrokesRef = useRef(0)
  const correctKeystrokesRef = useRef(0)
  const { updateSpeed, stop: stopAudio } = useRaceAudio(soundEnabled)

  const resetTest = useCallback(() => {
    stopAudio()
    const fresh = generateTestContent({
      track,
      difficulty,
      duration,
      punctuation,
      textCase,
      avoidText: previousTextRef.current,
    })
    previousTextRef.current = fresh
    totalKeystrokesRef.current = 0
    correctKeystrokesRef.current = 0
    setExpectedText(fresh)
    setTypedText('')
    setStatus('idle')
    setTimeLeft(duration)
    setElapsedSeconds(0)
    setLiveWpm(0)
    setBestWpm(0)
    setLiveAccuracy(100)
    setFinalResult(null)
    startTimeRef.current = null
    savedRef.current = false
    window.setTimeout(() => inputRef.current?.focus(), 0)
  }, [track, difficulty, duration, punctuation, textCase, stopAudio])

  // Load fresh content whenever track or config changes
  useEffect(() => {
    resetTest()
  }, [resetTest])

  const finishTest = useCallback(
    (finalTyped) => {
      stopAudio()
      setStatus('finished')

      const elapsed = Math.max(
        1,
        startTimeRef.current ? (Date.now() - startTimeRef.current) / 1000 : duration
      )
      const charStats = computeCharStats(expectedText, finalTyped)
      const wordStats = computeWordStats(expectedText, finalTyped)
      const wpm = calculateWpm(charStats.correctCharacters, Math.min(elapsed, duration))
      const accuracy = calculateAccuracy(
        correctKeystrokesRef.current,
        totalKeystrokesRef.current
      )
      const peakWpm = Math.max(bestWpm, wpm)

      const summary = {
        track,
        difficulty,
        duration,
        wpm,
        bestWpm: peakWpm,
        accuracy,
        totalWords: wordStats.totalWords,
        correctWords: wordStats.correctWords,
        incorrectWords: wordStats.incorrectWords,
        correctCharacters: charStats.correctCharacters,
        incorrectCharacters: charStats.incorrectCharacters,
        punctuation,
        textCase,
      }

      setFinalResult(summary)

      if (isAuthenticated && !savedRef.current) {
        savedRef.current = true
        typingApi.saveResult(summary).catch(() => {})
      }
    },
    [
      bestWpm,
      difficulty,
      duration,
      expectedText,
      isAuthenticated,
      punctuation,
      stopAudio,
      textCase,
      track,
    ]
  )

  // Countdown timer
  useEffect(() => {
    if (status !== 'running') return undefined

    const interval = window.setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000
      const remaining = Math.max(0, Math.floor(duration - elapsed))
      setElapsedSeconds(Math.min(duration, elapsed))
      setTimeLeft(remaining)

      // Update live WPM on every tick so pausing smoothly drops WPM while accuracy stays unchanged
      const charStats = computeCharStats(expectedText, typedText)
      const currentWpm = calculateWpm(charStats.correctCharacters, Math.max(0.5, elapsed))
      setLiveWpm(currentWpm)
      updateSpeed(currentWpm)

      if (remaining <= 0) {
        window.clearInterval(interval)
        finishTest(typedText)
      }
    }, 100)

    return () => window.clearInterval(interval)
  }, [status, duration, typedText, expectedText, finishTest, updateSpeed])

  // Keyboard shortcuts (Escape = restart, Ctrl+Shift = change track)
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault()
        resetTest()
      } else if (e.ctrlKey && e.shiftKey && e.key === 'Shift') {
        e.preventDefault()
        stopAudio()
        navigate('/tracks')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [resetTest, navigate, stopAudio])

  const handleInputChange = (e) => {
    if (status === 'finished') return
    const nextValue = e.target.value

    // Prevent typing past expected text length
    if (nextValue.length > expectedText.length) return

    if (status === 'idle' && nextValue.length > 0) {
      startTimeRef.current = Date.now()
      setStatus('running')
      setTimeLeft(Math.max(0, duration - 1))
    }

    // Track strict keystrokes when adding characters (ignore backspace for denominator)
    if (nextValue.length > typedText.length) {
      const addedCount = nextValue.length - typedText.length
      totalKeystrokesRef.current += addedCount
      for (let i = typedText.length; i < nextValue.length; i += 1) {
        if (nextValue[i] === expectedText[i]) {
          correctKeystrokesRef.current += 1
        }
      }
    }

    setTypedText(nextValue)

    const charStats = computeCharStats(expectedText, nextValue)
    const elapsed = startTimeRef.current
      ? Math.max(0.5, (Date.now() - startTimeRef.current) / 1000)
      : 0.5
    const wpm = calculateWpm(charStats.correctCharacters, elapsed)
    const accuracy = calculateAccuracy(
      correctKeystrokesRef.current,
      totalKeystrokesRef.current
    )

    setLiveWpm(wpm)
    setBestWpm((prev) => Math.max(prev, wpm))
    setLiveAccuracy(accuracy)
    updateSpeed(wpm)

    if (nextValue.length === expectedText.length && expectedText.length > 0) {
      finishTest(nextValue)
    }
  }

  const handleChangeTrack = () => {
    stopAudio()
    navigate('/tracks')
  }

  const wordStats = computeWordStats(expectedText, typedText)
  // Car position is tied ONLY to actual typing progress (never moves when idle)
  const carProgress =
    expectedText.length > 0 ? Math.min(1, typedText.length / expectedText.length) : 0
  const avatarLetter = user?.username
    ? user.username.charAt(0).toUpperCase()
    : user?.email
    ? user.email.charAt(0).toUpperCase()
    : null

  const minimalHeader = (
    <header className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
      <Link to="/tracks" className="font-sport text-2xl font-bold italic tracking-tight">
        <span className="text-[var(--text)]">Speedo</span>
        <span className="text-[var(--primary)]">Type</span>
      </Link>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        {isAuthenticated ? (
          <Link
            to="/stats"
            aria-label="Profile and stats"
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--primary)]/80 bg-[var(--surface-elevated)] text-sm font-bold text-[var(--text)] transition-transform hover:scale-105"
          >
            {avatarLetter || 'R'}
          </Link>
        ) : (
          <Link
            to="/signin"
            className="rounded-full border border-[var(--border)] px-4 py-1.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            Sign In
          </Link>
        )}
      </div>
    </header>
  )

  if (status === 'finished' && finalResult) {
    return (
      <main className="min-h-screen bg-[var(--bg)]">
        {minimalHeader}
        <TestResultView
          result={finalResult}
          expectedText={expectedText}
          typedText={typedText}
          isAuthenticated={isAuthenticated}
          onRestart={resetTest}
          onChangeTrack={handleChangeTrack}
        />
      </main>
    )
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--bg)] px-4 pb-8 sm:px-6">
      {minimalHeader}
      {/* Hidden input that captures real typing (paste disabled for fair play) */}
      <input
        ref={inputRef}
        type="text"
        value={typedText}
        onChange={handleInputChange}
        onPaste={(e) => e.preventDefault()}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        aria-label="Typing input"
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        className="pointer-events-none fixed left-0 top-0 h-px w-px opacity-0"
      />

      {/* Settings Bar */}
      <TypingSettings
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        duration={duration}
        setDuration={setDuration}
        textCase={textCase}
        setTextCase={setTextCase}
        punctuation={punctuation}
        setPunctuation={setPunctuation}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        locked={status === 'running'}
      />

      {/* Live Performance Gauge + Accuracy & Time Wings */}
      <div className="mx-auto mt-4 grid max-w-4xl grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
        <div className="mx-auto flex w-44 flex-col items-center rounded-2xl border border-[var(--primary)]/40 bg-[var(--surface)]/80 px-5 py-3 shadow-md md:mr-0">
          <span className="font-sport text-2xl font-bold italic text-[var(--primary)] sm:text-3xl">
            {liveAccuracy}%
          </span>
          <span className="text-xs text-[var(--text-secondary)]">accuracy</span>
        </div>

        <Speedometer wpm={liveWpm} />

        <div className="mx-auto flex w-44 flex-col items-center rounded-2xl border border-[var(--primary)]/40 bg-[var(--surface)]/80 px-5 py-3 shadow-md md:ml-0">
          <span className="font-sport text-2xl font-bold italic text-[var(--primary)] sm:text-3xl">
            {formatTime(timeLeft)}
          </span>
          <span className="text-xs text-[var(--text-secondary)]">time</span>
        </div>
      </div>

      {/* Dynamic Racing Car Track */}
      <div className="mt-2">
        <RacingCar progress={carProgress} wpm={liveWpm} />
      </div>

      {/* Auto-Scrolling Monospace Typing Viewport */}
      <div className="mt-2">
        <TypingViewport
          expectedText={expectedText}
          typedText={typedText}
          isFocused={isFocused}
          onFocusRequest={() => inputRef.current?.focus()}
        />
      </div>

      {/* Bottom Controls */}
      <div className="mx-auto mt-4 flex max-w-xl flex-wrap items-center justify-center gap-6 text-sm">
        <div className="font-sport text-base font-bold text-[var(--text)]">
          <span className="text-[var(--primary)]">{wordStats.typedWordsCount}</span>
          <span className="text-[var(--text-secondary)]"> / {wordStats.totalWords} words</span>
        </div>

        <span className="hidden h-7 w-px bg-[var(--border)] sm:block" aria-hidden="true" />

        <button
          type="button"
          onClick={resetTest}
          className="inline-flex items-center gap-2 text-[var(--text)] transition-colors hover:text-[var(--primary)]"
        >
          <RotateCcw className="h-4 w-4" />
          <span className="flex flex-col items-start leading-tight">
            <span className="font-semibold">restart</span>
            <span className="text-[10px] text-[var(--text-secondary)]">esc</span>
          </span>
        </button>

        <span className="hidden h-7 w-px bg-[var(--border)] sm:block" aria-hidden="true" />

        <button
          type="button"
          onClick={handleChangeTrack}
          className="inline-flex items-center gap-2 text-[var(--text)] transition-colors hover:text-[var(--primary)]"
        >
          <ArrowLeftRight className="h-4 w-4" />
          <span className="flex flex-col items-start leading-tight">
            <span className="font-semibold">change track</span>
            <span className="text-[10px] text-[var(--text-secondary)]">ctrl + shift</span>
          </span>
        </button>
      </div>
    </main>
  )
}
