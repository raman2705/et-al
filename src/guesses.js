import { readJSON, writeJSON } from './storage.js'

const GUESSES_KEY = 'etal.guesses'

// A paper's guess question, if it has a usable, reviewed one. Otherwise null.
export function guessFor(paper) {
  const g = paper.guess
  if (!g || g.status !== 'reviewed') return null
  if (!g.question || !Array.isArray(g.options) || g.options.length !== 2 || !g.answer) return null
  return g
}

// What the reader did on each guess card: { P006: 'More', P003: null }.
// A string is the option they picked; null means they skipped.
// A paper that isn't listed hasn't been asked yet.
export function loadGuesses() {
  const saved = readJSON(GUESSES_KEY, {})
  return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {}
}

export function writeGuesses(guesses) {
  writeJSON(GUESSES_KEY, guesses)
}
