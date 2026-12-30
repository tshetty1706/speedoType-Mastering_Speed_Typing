export function calculateWpm(correctChars, elapsedSeconds) {
  if (!correctChars || elapsedSeconds <= 0) return 0
  const minutes = elapsedSeconds / 60
  return Math.max(0, Math.round(correctChars / 5 / minutes))
}

export function calculateAccuracy(correctChars, totalTypedChars) {
  if (!totalTypedChars || totalTypedChars <= 0) return 100
  return Math.min(100, Math.max(0, Math.round((correctChars / totalTypedChars) * 100)))
}

export function computeWordStats(expectedText, typedText) {
  const expectedWords = expectedText.trim().split(/\s+/).filter(Boolean)
  const typedWords = typedText.trim().length > 0 ? typedText.trim().split(/\s+/) : []

  let correctWords = 0
  let incorrectWords = 0

  for (let i = 0; i < typedWords.length; i += 1) {
    if (typedWords[i] === expectedWords[i]) {
      correctWords += 1
    } else {
      incorrectWords += 1
    }
  }

  return {
    totalWords: expectedWords.length,
    typedWordsCount: typedWords.length,
    correctWords,
    incorrectWords,
  }
}

export function computeCharStats(expectedText, typedText) {
  let correctCharacters = 0
  let incorrectCharacters = 0

  for (let i = 0; i < typedText.length; i += 1) {
    if (typedText[i] === expectedText[i]) {
      correctCharacters += 1
    } else {
      incorrectCharacters += 1
    }
  }

  return {
    correctCharacters,
    incorrectCharacters,
    totalTyped: typedText.length,
  }
}
