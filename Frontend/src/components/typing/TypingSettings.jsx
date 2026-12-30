import { BarChart2, Clock, Quote, Volume2, VolumeX, Type, ChevronDown } from 'lucide-react'

const DIFFICULTIES = ['easy', 'medium', 'hard']
const TIMERS = [15, 30, 60, 120]

function StyledSelect({ icon: Icon, iconClass, value, onChange, disabled, options, label, textClass = 'text-[var(--text)]' }) {
  return (
    <div className="relative flex items-center">
      <Icon className={`pointer-events-none h-4 w-4 shrink-0 ${iconClass}`} />
      <select
        value={value}
        disabled={disabled}
        onChange={onChange}
        aria-label={label}
        className={`cursor-pointer appearance-none rounded-md bg-transparent py-1 pl-2 pr-6 font-semibold outline-none transition-colors hover:bg-[var(--surface-muted)] disabled:cursor-not-allowed disabled:opacity-60 ${textClass}`}
      >
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="bg-[var(--surface)] text-[var(--text)]"
          >
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-1.5 h-3.5 w-3.5 text-[var(--text-secondary)]" />
    </div>
  )
}

export default function TypingSettings({
  difficulty,
  setDifficulty,
  duration,
  setDuration,
  textCase,
  setTextCase,
  punctuation,
  setPunctuation,
  soundEnabled,
  setSoundEnabled,
  locked = false,
}) {
  return (
    <div className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-1.5 text-xs font-medium shadow-md backdrop-blur-md sm:px-5 sm:text-sm">
      <StyledSelect
        icon={BarChart2}
        iconClass="text-[var(--primary)]"
        textClass="text-[var(--primary)]"
        value={difficulty}
        disabled={locked}
        onChange={(e) => setDifficulty(e.target.value)}
        label="Difficulty"
        options={DIFFICULTIES.map((d) => ({ value: d, label: d }))}
      />

      <span className="hidden h-4 w-px bg-[var(--border)] sm:block" aria-hidden="true" />

      <StyledSelect
        icon={Clock}
        iconClass="text-[var(--text-secondary)]"
        value={duration}
        disabled={locked}
        onChange={(e) => setDuration(Number(e.target.value))}
        label="Timer duration"
        options={TIMERS.map((t) => ({ value: t, label: `${t}s` }))}
      />

      <span className="hidden h-4 w-px bg-[var(--border)] sm:block" aria-hidden="true" />

      <StyledSelect
        icon={Type}
        iconClass="text-[var(--text-secondary)]"
        value={textCase}
        disabled={locked}
        onChange={(e) => setTextCase(e.target.value)}
        label="Letter case"
        options={[
          { value: 'lowercase', label: 'lowercase' },
          { value: 'uppercase', label: 'Uppercase' },
        ]}
      />

      <span className="hidden h-4 w-px bg-[var(--border)] sm:block" aria-hidden="true" />

      {/* Punctuation Toggle */}
      <button
        type="button"
        disabled={locked}
        onClick={() => setPunctuation((prev) => !prev)}
        aria-pressed={punctuation}
        className="flex items-center gap-2 rounded-md px-2 py-1 text-[var(--text)] transition-colors hover:bg-[var(--surface-muted)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Quote className="h-3.5 w-3.5 text-[var(--primary)]" />
        <span>punctuation</span>
        <span
          className={`relative inline-flex h-5 w-9 items-center rounded-full border border-[var(--border)] p-0.5 transition-colors ${
            punctuation ? 'bg-[var(--primary)]' : 'bg-[var(--surface-muted)]'
          }`}
        >
          <span
            className={`h-3.5 w-3.5 rounded-full bg-white transition-transform duration-200 ${
              punctuation ? 'translate-x-4' : 'translate-x-0'
            }`}
          />
        </span>
      </button>

      <span className="hidden h-4 w-px bg-[var(--border)] sm:block" aria-hidden="true" />

      {/* Sound Toggle */}
      <button
        type="button"
        onClick={() => setSoundEnabled((prev) => !prev)}
        aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
        aria-pressed={soundEnabled}
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
          soundEnabled
            ? 'text-[var(--primary)] hover:bg-[var(--primary-soft)]'
            : 'text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]'
        }`}
      >
        {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>
    </div>
  )
}
