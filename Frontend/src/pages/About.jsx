import { Info } from 'lucide-react'

export default function About() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="flex items-center gap-3">
        <Info className="h-7 w-7 text-[var(--primary)]" />
        <h1 className="font-sport text-3xl font-bold italic text-[var(--text)]">
          About SpeedoType
        </h1>
      </div>
      <div className="mt-6 max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 leading-relaxed text-[var(--text-secondary)]">
        <p>
          <strong className="text-[var(--text)]">SpeedoType</strong> combines the thrill of
          high-speed racing with focused typing practice. Built on the MERN stack, it helps
          you measure speed, sharpen accuracy, and master different typing tracks.
        </p>
      </div>
    </main>
  )
}
