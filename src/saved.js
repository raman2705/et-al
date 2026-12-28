import { readJSON, writeJSON } from './storage.js'

const SAVED_KEY = 'etal.saved'

// Saved paper ids, newest first. Unknown ids (from an older data file) are dropped.
export function loadSaved(validIds) {
  const saved = readJSON(SAVED_KEY, [])
  if (!Array.isArray(saved)) return []
  return saved.filter((id) => validIds.has(id))
}

export function writeSaved(ids) {
  writeJSON(SAVED_KEY, ids)
}
