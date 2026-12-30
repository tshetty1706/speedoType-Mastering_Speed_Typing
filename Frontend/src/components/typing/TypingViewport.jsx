import { useEffect, useRef } from 'react'

export default function TypingViewport({
  expectedText,
  typedText,
  onFocusRequest,
  isFocused,
}) {
  const containerRef = useRef(null)
  const cursorRef = useRef(null)

  const lastScrollTopRef = useRef(0)

  // Auto-scroll active line upward smoothly ONLY when advancing to a new line
  useEffect(() => {
    const container = containerRef.current
    const cursor = cursorRef.current
    if (!container || !cursor) return

    const targetScrollTop = Math.max(0, cursor.offsetTop - 44)
    if (Math.abs(targetScrollTop - lastScrollTopRef.current) > 10) {
      lastScrollTopRef.current = targetScrollTop
      container.scrollTo({ top: targetScrollTop, behavior: 'smooth' })
    }
  }, [typedText.length])

  const chars = expectedText.split('')

  return (
    <div
      onClick={onFocusRequest}
      className="relative mx-auto w-full max-w-6xl cursor-text select-none overflow-hidden rounded-2xl px-4 py-6 sm:px-8"
    >
      <div
        ref={containerRef}
        className="relative h-[116px] overflow-hidden font-mono text-xl leading-[2.4rem] tracking-wide sm:text-2xl sm:leading-[2.9rem]"
      >
        <p className="m-0 break-words whitespace-pre-wrap">
          {chars.map((char, index) => {
            const isTyped = index < typedText.length
            const isCurrent = index === typedText.length
            const isCorrect = isTyped && typedText[index] === char

            let colorClass = 'text-[var(--text-secondary)]/55'
            if (isTyped) {
              colorClass = isCorrect
                ? 'text-[var(--primary)]'
                : 'text-rose-500 underline decoration-rose-500/60 underline-offset-4'
            }

            return (
              <span
                key={index}
                ref={isCurrent ? cursorRef : undefined}
                className={`relative ${colorClass}`}
              >
                {isCurrent && (
                  <span
                    className={`pointer-events-none absolute -left-[1px] top-1 bottom-1 w-[2.5px] rounded-full bg-[var(--primary)] ${
                      isFocused ? 'animate-pulse' : 'opacity-40'
                    }`}
                    aria-hidden="true"
                  />
                )}
                {char}
              </span>
            )
          })}
        </p>
      </div>

      {!isFocused && typedText.length === 0 && (
        <p className="mt-2 text-center text-xs font-medium text-[var(--text-secondary)]">
          Click here or start typing to race
        </p>
      )}
    </div>
  )
}
