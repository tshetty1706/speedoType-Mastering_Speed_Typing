import crypto from 'crypto'
import User from '../models/User.js'

const ADJECTIVES = [
  'Turbo',
  'Neon',
  'Swift',
  'Rapid',
  'Nitro',
  'Apex',
  'Hyper',
  'Blaze',
  'Cyber',
  'Drift',
  'Volt',
  'Velocity',
]

const NOUNS = [
  'Falcon',
  'Racer',
  'Piston',
  'Comet',
  'Viper',
  'Shift',
  'Spark',
  'Pulse',
  'Rider',
  'Turbo',
  'Runner',
  'Arrow',
]

function buildCandidateUsername() {
  const adj = ADJECTIVES[crypto.randomInt(0, ADJECTIVES.length)]
  const noun = NOUNS[crypto.randomInt(0, NOUNS.length)]
  const num = crypto.randomInt(100, 1000)
  return `${adj}${noun}${num}`
}

export async function assignUsernameIfMissing(user) {
  if (user.username) {
    return { user, isFirstLogin: false }
  }

  for (let attempt = 0; attempt < 10; attempt += 1) {
    const candidate = buildCandidateUsername()
    try {
      const updated = await User.findOneAndUpdate(
        { _id: user._id, username: null },
        { username: candidate, usernameAssignedAt: new Date() },
        { new: true }
      )
      if (updated) {
        return { user: updated, isFirstLogin: true }
      }
      const existing = await User.findById(user._id)
      return { user: existing, isFirstLogin: false }
    } catch (error) {
      if (error?.code !== 11000) throw error
    }
  }

  throw new Error('Could not assign a unique username')
}
