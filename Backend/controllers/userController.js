import User from '../models/User.js'

const ALLOWED_DIFFICULTIES = ['easy', 'medium', 'hard']
const ALLOWED_TRACKS = ['random', 'numbers', 'poems', 'quotes', 'stories', 'paragraphs']
const ALLOWED_DURATIONS = [15, 30, 60, 120]
const ALLOWED_CASES = ['lowercase', 'uppercase']

export async function getSettings(req, res) {
  try {
    const user = await User.findById(req.userId).select('typingSettings').lean()
    if (!user) {
      return res.status(404).json({ message: 'User not found.' })
    }
    return res.json({ settings: user.typingSettings || {} })
  } catch {
    return res.status(500).json({ message: 'Unable to load settings.' })
  }
}

export async function updateSettings(req, res) {
  try {
    const body = req.body || {}
    const updates = {}

    if (ALLOWED_DIFFICULTIES.includes(body.difficulty)) {
      updates['typingSettings.difficulty'] = body.difficulty
    }
    if (ALLOWED_TRACKS.includes(body.track)) {
      updates['typingSettings.track'] = body.track
    }
    if (ALLOWED_DURATIONS.includes(Number(body.duration))) {
      updates['typingSettings.duration'] = Number(body.duration)
    }
    if (ALLOWED_CASES.includes(body.textCase)) {
      updates['typingSettings.textCase'] = body.textCase
    }
    if (typeof body.punctuation === 'boolean') {
      updates['typingSettings.punctuation'] = body.punctuation
    }
    if (typeof body.soundEnabled === 'boolean') {
      updates['typingSettings.soundEnabled'] = body.soundEnabled
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid settings provided.' })
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: updates },
      { new: true, runValidators: true }
    )
      .select('typingSettings')
      .lean()

    return res.json({ settings: user?.typingSettings || {} })
  } catch {
    return res.status(500).json({ message: 'Unable to save settings.' })
  }
}
