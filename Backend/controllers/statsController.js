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
