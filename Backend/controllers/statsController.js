import TypingResult from '../models/TypingResult.js'

const TRACK_LABELS = {
  random: 'Random Words',
  numbers: 'Numbers & Symbols',
  poems: 'Poems',
  quotes: 'Quotes',
  stories: 'Stories',
  paragraphs: 'Paragraphs',
}

export async function getUserStats(req, res) {
  try {
    const results = await TypingResult.find({ userId: req.userId }).lean()

    if (results.length === 0) {
      return res.json({
        bestSpeed: 0,
        bestAccuracy: 0,
        totalRaces: 0,
        topTrack: 'Not Set',
      })
    }

    let bestSpeed = 0
    let bestAccuracy = 0
    let bestTrackSlug = null
    let bestTrackWpm = -1

    for (const r of results) {
      if (r.wpm > bestSpeed) bestSpeed = r.wpm
      if (r.accuracy > bestAccuracy) bestAccuracy = r.accuracy
      if (r.wpm > bestTrackWpm) {
        bestTrackWpm = r.wpm
        bestTrackSlug = r.track
      }
    }

    return res.json({
      bestSpeed: Math.round(bestSpeed),
      bestAccuracy: Math.round(bestAccuracy),
      totalRaces: results.length,
      topTrack: TRACK_LABELS[bestTrackSlug] || 'Not Set',
    })
  } catch {
    return res.status(500).json({ message: 'Failed to retrieve statistics' })
  }
}

export async function getPerformanceOverview(req, res) {
  try {
    const range = req.query.range || '7d'
    const allResults = await TypingResult.find({ userId: req.userId })
      .sort({ completedAt: 1 })
      .lean()

    // 1. Best record per timer duration (same race for both WPM and accuracy)
    const durations = [15, 30, 60, 120]
    const timerRecords = durations.map((duration) => {
      const matches = allResults.filter((r) => r.duration === duration)
      if (matches.length === 0) {
        return { duration, hasRecord: false }
      }
      matches.sort((a, b) => {
        if (b.wpm !== a.wpm) return b.wpm - a.wpm
        if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy
        return new Date(b.completedAt) - new Date(a.completedAt)
      })
      const best = matches[0]
      return {
        duration,
        hasRecord: true,
        bestWpm: Math.round(best.wpm),
        accuracy: Math.round(best.accuracy),
        track: TRACK_LABELS[best.track] || best.track,
        difficulty: best.difficulty,
        correctChars: best.correctCharacters ?? 0,
        incorrectChars: best.incorrectCharacters ?? 0,
        totalChars: (best.correctCharacters ?? 0) + (best.incorrectCharacters ?? 0),
        completedAt: best.completedAt,
      }
    })

    // 2. Date-range filtered races for Performance Overview chart
    let cutoff = null
    if (range === '7d') {
      cutoff = new Date()
      cutoff.setDate(cutoff.getDate() - 7)
    } else if (range === '30d') {
      cutoff = new Date()
      cutoff.setDate(cutoff.getDate() - 30)
    }

    const filtered = cutoff
      ? allResults.filter((r) => new Date(r.completedAt) >= cutoff)
      : allResults

    const performanceOverview = filtered.map((r) => ({
      id: r._id,
      completedAt: r.completedAt,
      wpm: Math.round(r.wpm),
      accuracy: Math.round(r.accuracy),
      duration: r.duration,
      track: TRACK_LABELS[r.track] || r.track,
      difficulty: r.difficulty,
    }))

    return res.json({ timerRecords, performanceOverview })
  } catch {
    return res.status(500).json({ message: 'Failed to load performance overview' })
  }
}
