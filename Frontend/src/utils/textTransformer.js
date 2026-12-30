/**
 * Transforms typing passage text according to punctuation and letter-case settings.
 * - lowercase: all alphabetic characters lowercase
 * - uppercase: natural capitalized/mixed case (e.g. "India is my country. My name is ...")
 * - punctuation ON: preserves existing punctuation, and adds light natural punctuation
 *   when the source text has none (e.g. Random Words).
 */
export function transformText(
  rawText,
  { punctuation = true, textCase = 'lowercase', isNumbersTrack = false } = {}
) {
  let result = String(rawText || '').trim()

  if (!isNumbersTrack) {
    if (!punctuation) {
      result = result
        .replace(/[.,!?;:"'()[\]{}—–…]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    } else if (!/[.,!?;:]/.test(result)) {
      // Add natural punctuation marks to plain word lists like Random Words
      const words = result.split(/\s+/)
      const marks = [',', '.', ',', '.', '?', '!']
      result = words
        .map((w, i) => {
          if (i > 0 && (i + 1) % 5 === 0 && i < words.length - 1) {
            return w + marks[Math.floor((i + 1) / 5) % marks.length]
          }
          return w
        })
        .join(' ')
    }
  }

  if (textCase === 'uppercase') {
    // Mixed / Capitalized mode: capitalize sentence starts and every 4th word
    let capitalizeNext = true
    const words = result.split(' ')
    result = words
      .map((word, index) => {
        if (!word) return word
        const shouldCap = capitalizeNext || index % 5 === 0
        capitalizeNext = /[.!?]$/.test(word)
        if (shouldCap) {
          return word.charAt(0).toUpperCase() + word.slice(1)
        }
        return word
      })
      .join(' ')
  } else {
    result = result.toLowerCase()
  }

  return result
}
