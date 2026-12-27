import { FIELDS } from './fields.js'
import { readJSON, writeJSON } from './storage.js'

const PICKS_KEY = 'etal.picks'

// The fields picked in onboarding. Returns null if onboarding hasn't been done
// on this device yet. An empty list means "nothing picked", treated as all fields.
export function loadPicks() {
  const saved = readJSON(PICKS_KEY)
  if (!Array.isArray(saved)) return null
  return saved.filter((family) => family in FIELDS)
}

export function savePicks(picks) {
  writeJSON(PICKS_KEY, picks)
}

// Shuffle a copy of a list (Fisher-Yates).
export function shuffle(list, random = Math.random) {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

// For You order: papers from picked fields first, but every 4th card comes
// from a field that wasn't picked. When one group runs out, the other fills in.
// Both groups are shuffled, so call this once per visit.
export function forYouOrder(papers, picks, random = Math.random) {
  const picked = new Set(picks?.length ? picks : Object.keys(FIELDS))
  const mine = shuffle(papers.filter((p) => picked.has(p.family)), random)
  const others = shuffle(papers.filter((p) => !picked.has(p.family)), random)

  const order = []
  while (mine.length || others.length) {
    const surpriseSlot = (order.length + 1) % 4 === 0
    const from = surpriseSlot ? (others.length ? others : mine) : mine.length ? mine : others
    order.push(from.shift())
  }
  return order
}
