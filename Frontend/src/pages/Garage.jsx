import { CarFront } from 'lucide-react'

export default function Garage() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="flex items-center gap-3">
        <CarFront className="h-7 w-7 text-[var(--primary)]" />
        <h1 className="font-sport text-3xl font-bold italic text-[var(--text)]">
          Garage
        </h1>
      </div>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        Customize your racing car, themes, and unlocked typing achievements.
      </p>
      <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
        <p className="text-[var(--text-secondary)]">
          More racing themes and car decals coming soon.
        </p>
      </div>
    </main>
  )
}
