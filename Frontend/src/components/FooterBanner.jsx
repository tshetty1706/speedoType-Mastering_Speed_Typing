export default function FooterBanner() {
  return (
    <footer className="mx-auto max-w-[1440px] px-4 pb-8 pt-2 sm:px-6 lg:px-10">
      <div className="relative flex h-12 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        {/* Left Checkered Pattern */}
        <div
          className="checker-pattern pointer-events-none absolute inset-y-0 left-0 hidden w-44 opacity-75 sm:block"
          style={{
            maskImage: 'linear-gradient(to right, black 30%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, black 30%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Center Racing Text */}
        <p className="relative z-10 font-sport text-xs font-bold italic uppercase tracking-[0.28em] text-[var(--primary)] sm:text-sm">
          Type &bull; Accelerate &bull; Achieve
        </p>

        {/* Right Neon Diagonal Stripes */}
        <div
          className="racing-stripes pointer-events-none absolute inset-y-0 right-0 hidden w-28 opacity-90 sm:block"
          style={{
            maskImage: 'linear-gradient(to left, black 55%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to left, black 55%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      </div>
    </footer>
  )
}
