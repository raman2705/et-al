// Small wrappers around localStorage. Some browsers block it (private modes,
// strict settings), so every read and write is in try/catch and the app keeps
// working without it.

export function readJSON(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage is unavailable or full. Nothing to do.
  }
}
