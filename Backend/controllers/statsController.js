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
    const results = await TypingResult.find({ user: req.userId }).lean()

    if (results.length === 0) {
      return res.json({
        stats: {
          bestSpeed: 0,
          bestAccuracy: 0,
          totalRaces: 0,
          topTrack: '—',
        },
      })
    }

    let bestSpeed = 0
    let bestAccuracy = 0
    const trackCounts = {}

    for (const r of results) {
      if (r.wpm > bestSpeed) bestSpeed = r.wpm
      if (r.accuracy > bestAccuracy) bestAccuracy = r.accuracy
      trackCounts[r.track] = (trackCounts[r.track] || 0) + 1
    }

    const topTrackSlug = Object.entries(trackCounts).sort((a, b) => b[1] - a[1])[0]?.[0]

    return res.json({
      stats: {
        bestSpeed: Math.round(bestSpeed),
        bestAccuracy: Math.round(bestAccuracy),
        totalRaces: results.length,
        topTrack: TRACK_LABELS[topTrackSlug] || topTrackSlug || '—',
      },
    })
  } catch {
    return res.status(500).json({ message: 'Failed to retrieve statistics' })
  }
}
