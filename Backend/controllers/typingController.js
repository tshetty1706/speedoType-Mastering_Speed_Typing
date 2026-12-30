import TypingResult from '../models/TypingResult.js'

const TRACK_LABELS = {
  random: 'Random Words',
  numbers: 'Numbers & Symbols',
  poems: 'Poems',
  quotes: 'Quotes',
  stories: 'Stories',
  paragraphs: 'Paragraphs',
}

export async function saveTypingResult(req, res) {
  try {
    const {
      track,
      difficulty,
      duration,
      wpm,
      bestWpm,
      accuracy,
      totalWords,
      correctWords,
      incorrectWords,
      correctCharacters,
      incorrectCharacters,
      punctuation,
      textCase,
    } = req.body || {}

    const result = await TypingResult.create({
      userId: req.userId,
      track,
      difficulty,
      duration: Number(duration),
      wpm: Math.max(0, Math.round(Number(wpm) || 0)),
      bestWpm: Math.max(0, Math.round(Number(bestWpm) || 0)),
      accuracy: Math.min(100, Math.max(0, Math.round(Number(accuracy) || 0))),
      totalWords: Math.max(0, Number(totalWords) || 0),
      correctWords: Math.max(0, Number(correctWords) || 0),
      incorrectWords: Math.max(0, Number(incorrectWords) || 0),
      correctCharacters: Math.max(0, Number(correctCharacters) || 0),
      incorrectCharacters: Math.max(0, Number(incorrectCharacters) || 0),
      punctuation: Boolean(punctuation),
      textCase: textCase === 'uppercase' ? 'uppercase' : 'lowercase',
    })

    return res.status(201).json({ result })
  } catch (error) {
    console.error('Save typing result error:', error.message)
    return res.status(400).json({ message: 'Unable to save typing result.' })
  }
}

export async function getTypingHistory(req, res) {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1)
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10))
    const skip = (page - 1) * limit

    const filter = { userId: req.userId }
    if (req.query.track) filter.track = req.query.track
    if (req.query.difficulty) filter.difficulty = req.query.difficulty

    const [results, total] = await Promise.all([
      TypingResult.find(filter)
        .sort({ completedAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      TypingResult.countDocuments(filter),
    ])

    return res.json({
      results,
      page,
      totalPages: Math.ceil(total / limit),
      total,
    })
  } catch {
    return res.status(500).json({ message: 'Failed to load typing history.' })
  }
}

export async function getRecentResults(req, res) {
  try {
    const results = await TypingResult.find({ userId: req.userId })
      .sort({ completedAt: -1 })
      .limit(5)
      .lean()
    return res.json({ results })
  } catch {
    return res.status(500).json({ message: 'Failed to load recent results.' })
  }
}

export async function getAggregatedStats(req, res) {
  try {
    const results = await TypingResult.find({ userId: req.userId }).lean()

    if (results.length === 0) {
      return res.json({
        bestSpeed: 0,
        bestAccuracy: 0,
        averageWpm: 0,
        averageAccuracy: 0,
        totalRaces: 0,
        topTrack: 'Not Set',
        byTrack: [],
      })
    }

    let bestSpeed = 0
    let bestAccuracy = 0
    let sumWpm = 0
    let sumAccuracy = 0
    let bestTrackSlug = null
    let bestTrackWpm = -1
    const trackMap = {}

    for (const r of results) {
      if (r.wpm > bestSpeed) bestSpeed = r.wpm
      if (r.accuracy > bestAccuracy) bestAccuracy = r.accuracy
      if (r.wpm > bestTrackWpm) {
        bestTrackWpm = r.wpm
        bestTrackSlug = r.track
      }
      sumWpm += r.wpm
      sumAccuracy += r.accuracy

      if (!trackMap[r.track]) {
        trackMap[r.track] = {
          track: r.track,
          label: TRACK_LABELS[r.track] || r.track,
          races: 0,
          bestWpm: 0,
          sumWpm: 0,
        }
      }
      trackMap[r.track].races += 1
      trackMap[r.track].sumWpm += r.wpm
      if (r.wpm > trackMap[r.track].bestWpm) {
        trackMap[r.track].bestWpm = r.wpm
      }
    }

    const byTrack = Object.values(trackMap).map((t) => ({
      track: t.track,
      label: t.label,
      races: t.races,
      bestWpm: Math.round(t.bestWpm),
      avgWpm: Math.round(t.sumWpm / t.races),
    }))

    return res.json({
      bestSpeed: Math.round(bestSpeed),
      bestAccuracy: Math.round(bestAccuracy),
      averageWpm: Math.round(sumWpm / results.length),
      averageAccuracy: Math.round(sumAccuracy / results.length),
      totalRaces: results.length,
      topTrack: TRACK_LABELS[bestTrackSlug] || 'Not Set',
      byTrack,
    })
  } catch {
    return res.status(500).json({ message: 'Failed to retrieve statistics.' })
  }
}
