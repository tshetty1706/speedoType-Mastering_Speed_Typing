import { useState } from 'react'
import {
  Info,
  Gauge,
  Target,
  CheckCircle2,
  XCircle,
  BarChart3,
  Trophy,
  Activity,
  Clock,
  Flag,
  ExternalLink,
  Bug,
  Sparkles,
  Code2,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

const REPO_URL = 'https://github.com/tshetty1706/speedoType-Mastering_Speed_Typing'
const ISSUES_URL = `${REPO_URL}/issues`
const PROFILE_URL = 'https://github.com/tshetty1706'

const STEPS = [
  'Choose a typing track.',
  'Select a difficulty level (Easy, Medium, Hard).',
  'Select a timer duration (15s, 30s, 60s, 120s).',
  'Start typing the displayed content.',
  'Monitor live WPM, accuracy, and your racing car.',
  'Complete the race when the timer hits zero.',
  'Review your performance and beat your personal best.',
]

const METRICS = [
  {
    icon: Gauge,
    title: 'Words Per Minute (WPM)',
    desc: 'Measures net typing speed using the standard 5-character word formula.',
    status: 'Tracked',
  },
  {
    icon: Activity,
    title: 'Raw WPM',
    desc: 'Measures pure typing pace before accuracy adjustments.',
    status: 'Planned',
  },
  {
    icon: Target,
    title: 'Accuracy',
    desc: 'Percentage of keystrokes typed correctly (strict keystroke accuracy).',
    status: 'Tracked',
  },
  {
    icon: CheckCircle2,
    title: 'Correct Characters',
    desc: 'Total characters matching the prompt at their exact position.',
    status: 'Tracked',
  },
  {
    icon: XCircle,
    title: 'Incorrect Characters',
    desc: 'Characters typed incorrectly, helping highlight problem keys.',
    status: 'Tracked',
  },
  {
    icon: Trophy,
    title: 'Best Speed',
    desc: 'Your highest WPM achieved across all completed typing races.',
    status: 'Tracked',
  },
  {
    icon: BarChart3,
    title: 'Average Speed',
    desc: 'Average WPM calculated across your completed typing tests.',
    status: 'Tracked',
  },
  {
    icon: Flag,
    title: 'Total Races & Track Stats',
    desc: 'Tracks completed races and compares performance across all 6 tracks.',
    status: 'Tracked',
  },
  {
    icon: Clock,
    title: 'Consistency & Time Graph',
    desc: 'Shows speed stability and fluctuations throughout a typing test.',
    status: 'Planned',
  },
]

export default function About() {
  const [feedbackType, setFeedbackType] = useState('Bug Report')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return
    setSubmitted(true)
    setTitle('')
    setDescription('')
  }

  return (
    <main className="mx-auto max-w-[1440px] space-y-10 px-4 py-10 sm:px-6 lg:px-10">
      {/* Section A – About SpeedoType */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10">
        <div className="flex items-center gap-3">
          <Info className="h-7 w-7 text-[var(--primary)]" />
          <h1 className="font-sport text-3xl font-bold italic text-[var(--text)] sm:text-4xl">
            About <span className="text-[var(--primary)]">SpeedoType</span>
          </h1>
        </div>
        <p className="mt-2 font-sport text-lg font-bold italic text-[var(--primary)]">
          Type Faster. Go Further.
        </p>
        <div className="mt-4 max-w-3xl space-y-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <p>
            SpeedoType is a racing-inspired typing practice application designed to make improving
            typing speed and accuracy more engaging.
          </p>
          <p>
            This project started as a small typing practice application that I built when I first
            gained experience with the MERN stack. While learning MongoDB, Express.js, React, and
            Node.js, I created a simple mini-project to understand how a full-stack application
            works.
          </p>
          <p>
            Later, I decided to revisit that initial project and turn it into a complete
            application with a proper typing engine, multiple typing tracks, performance
            statistics, authentication, racing-inspired UI, and a more engaging user experience.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
          >
            <Code2 className="h-4 w-4" />
            <span>View Source Code</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Section B – How It Works */}
      <section>
        <h2 className="font-sport text-2xl font-bold italic text-[var(--text)]">
          How It <span className="text-[var(--primary)]">Works</span>
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <div
              key={step}
              className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--primary-soft)] font-sport text-sm font-bold text-[var(--primary)]">
                {i + 1}
              </span>
              <p className="text-sm text-[var(--text-secondary)]">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section C – Understanding Your Performance */}
      <section>
        <h2 className="font-sport text-2xl font-bold italic text-[var(--text)]">
          Understanding Your <span className="text-[var(--primary)]">Performance</span>
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Every keystroke tells a story. Here&apos;s how SpeedoType measures your performance.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {METRICS.map(({ icon: Icon, title: metricTitle, desc, status }) => (
            <div
              key={metricTitle}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${status === 'Tracked'
                      ? 'bg-[var(--primary-soft)] text-[var(--primary)]'
                      : 'border border-[var(--border)] text-[var(--text-secondary)]'
                    }`}
                >
                  {status}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-[var(--text)]">{metricTitle}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section D – Race Results */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="font-sport text-xl font-bold italic text-[var(--text)]">
          Race Results
        </h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Completed typing tests display a detailed performance summary with final WPM, strict
          accuracy, word counts, peak WPM, and a color-coded typing preview.
        </p>
      </section>

      {/* Section E – Bug Report & Feature Requests + GitHub */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="font-sport text-2xl font-bold italic text-[var(--text)]">
            Help Improve <span className="text-[var(--primary)]">SpeedoType</span>
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Found a bug or have an idea that could make SpeedoType better? Your feedback is welcome.
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <select
              value={feedbackType}
              onChange={(e) => setFeedbackType(e.target.value)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
            >
              <option>Bug Report</option>
              <option>Feature Request</option>
              <option>UI/UX Suggestion</option>
              <option>General Feedback</option>
            </select>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                setSubmitted(false)
              }}
              placeholder="Title"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
            />
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value)
                setSubmitted(false)
              }}
              placeholder="Describe the bug or feature idea..."
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--primary)]"
            />
            {submitted && (
              <p className="text-xs font-semibold text-[var(--primary)]">
                Thanks for your feedback! For fastest tracking, you can also open an issue on GitHub.
              </p>
            )}
            <div className="flex flex-wrap gap-2.5">
              <button
                type="submit"
                className="btn-primary-glow rounded-full px-5 py-2 text-xs font-bold sm:text-sm"
              >
                Submit Feedback
              </button>
              <a
                href={ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)] sm:text-sm"
              >
                <Bug className="h-3.5 w-3.5" />
                <span>Report on GitHub</span>
              </a>
              <a
                href={ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)] sm:text-sm"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Request a Feature</span>
              </a>
            </div>
          </form>
        </div>

        {/* Contact & Contributor */}
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="font-sport text-xl font-bold italic text-[var(--text)]">
              Get in Touch
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Have questions, suggestions, or feedback about SpeedoType? Feel free to connect with me.
            </p>
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/60 bg-[var(--primary-soft)] px-5 py-2.5 text-sm font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-[var(--primary-contrast)]"
            >
              <FaGithub className="h-4 w-4" />
              <span>Connect on GitHub</span>
            </a>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="font-sport text-xl font-bold italic text-[var(--text)]">
              Built By
            </h2>
            <div className="mt-4 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[var(--primary)] bg-[var(--surface-muted)] font-sport text-lg font-bold text-[var(--primary)]">
                TS
              </div>
              <div>
                <p className="text-base font-bold text-[var(--text)]">Trisha Shetty</p>
                <a
                  href={PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:underline"
                >
                  <FaGithub className="h-3.5 w-3.5" />
                  <span>@tshetty1706</span>
                </a>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Created and developed SpeedoType as a personal MERN stack learning project,
                  evolving an initial typing mini-project into a complete racing-inspired typing
                  application.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
