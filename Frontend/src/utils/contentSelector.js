import contentData from '../data/typingContent.json'
import { transformText } from './textTransformer'

const TRACK_KEY_MAP = {
  random: 'randomWords',
  numbers: 'numbers',
  poems: 'poems',
  quotes: 'quotes',
  stories: 'stories',
  paragraphs: 'paragraphs',
}

const REFERENCE_WPM = {
  easy: 30,
  medium: 45,
  hard: 60,
}

const CONTENT_BUFFER = 1.4

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function generateNumbersAndSymbols(difficulty, targetWords) {
  const easyTokens = [
    () => `${Math.floor(Math.random() * 10)}`,
    () => `${Math.floor(Math.random() * 9) + 1}+${Math.floor(Math.random() * 9)}`,
    () => `${Math.floor(Math.random() * 9) + 1}-${Math.floor(Math.random() * 9)}`,
    () => `${Math.floor(Math.random() * 10)}=${Math.floor(Math.random() * 10)}`,
  ]

  const mediumTokens = [
    () => `${Math.floor(Math.random() * 90) + 10}`,
    () => `$${Math.floor(Math.random() * 99) + 1}.${Math.floor(Math.random() * 90) + 10}`,
    () => `(${Math.floor(Math.random() * 90) + 10}+${Math.floor(Math.random() * 9) + 1})`,
    () => `${Math.floor(Math.random() * 99) + 1}%`,
    () => `${Math.floor(Math.random() * 9) + 1}*${Math.floor(Math.random() * 9) + 1}`,
    () => `#${Math.floor(Math.random() * 900) + 100}`,
  ]

  const hardTokens = [
    () => `[${Math.floor(Math.random() * 99) + 1}^${Math.floor(Math.random() * 9) + 1}]`,
    () => `{${Math.floor(Math.random() * 900) + 100}/${Math.floor(Math.random() * 9) + 1}}`,
    () => `$${Math.floor(Math.random() * 900) + 100}.${Math.floor(Math.random() * 99)}!`,
    () => `<${Math.floor(Math.random() * 99)}=${Math.floor(Math.random() * 99)}>&`,
    () => `@${Math.floor(Math.random() * 999) + 100}*${Math.floor(Math.random() * 9) + 1}#`,
    () => `(${Math.floor(Math.random() * 99)}-${Math.floor(Math.random() * 99)})~`,
  ]

  const pool =
    difficulty === 'hard' ? hardTokens : difficulty === 'medium' ? mediumTokens : easyTokens

  const tokens = []
  for (let i = 0; i < targetWords; i += 1) {
    tokens.push(randomItem(pool)())
  }
  return tokens.join(' ')
}

export function getTargetWordCount(difficulty, durationSeconds) {
  const refWpm = REFERENCE_WPM[difficulty] || REFERENCE_WPM.medium
  return Math.max(12, Math.ceil(refWpm * (durationSeconds / 60) * CONTENT_BUFFER))
}

export function generateTestContent({
  track = 'random',
  difficulty = 'medium',
  duration = 60,
  punctuation = true,
  textCase = 'lowercase',
  avoidText = '',
}) {
  const targetWords = getTargetWordCount(difficulty, duration)
  const isNumbersTrack = track === 'numbers'

  if (isNumbersTrack) {
    const raw = generateNumbersAndSymbols(difficulty, targetWords)
    return transformText(raw, { punctuation, textCase, isNumbersTrack: true })
  }

  const key = TRACK_KEY_MAP[track] || 'randomWords'
  const entries = contentData.tracks?.[key]?.[difficulty] || contentData.tracks.randomWords.easy

  let result = ''
  for (let attempt = 0; attempt < 5; attempt += 1) {
    let pool = shuffle(entries)
    const chunks = []
    let wordCount = 0
    let safety = 0

    while (wordCount < targetWords && safety < 40) {
      if (pool.length === 0) {
        pool = shuffle(entries)
      }
      const next = pool.pop()
      chunks.push(next.text)
      wordCount += next.wordCount || next.text.split(/\s+/).length
      safety += 1
    }

    result = transformText(chunks.join(' '), { punctuation, textCase, isNumbersTrack: false })
    if (result !== avoidText || entries.length <= 1) break
  }

  return result
}
