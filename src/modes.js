import { FIELDS } from './fields.js'

// Browse modes, in the order from CLAUDE.md.
export const MODES = [
  {
    id: 'surprise',
    name: 'Surprise me',
    description: "Fields you didn't pick.",
    // Used instead when every field (or none) is picked, and Surprise me shows a random five.
    allFieldsDescription: 'A random handful from every field.',
  },
  { id: 'who', name: 'Who studied this?', description: 'Real research that sounds made up.' },
  { id: 'contested', name: 'Contested', description: 'Findings with evidence on both sides.' },
  { id: 'rabbit', name: 'Rabbit hole', description: 'Start somewhere and keep going deeper.' },
  { id: 'cross', name: 'Crossovers', description: 'One question, explored by different fields.' },
  { id: 'myth', name: 'Myth check', description: 'What people believe, next to what studies found.' },
  { id: 'why', name: 'Why does that happen?', description: 'Everyday moments, explained by research.' },
  { id: 'origin', name: 'Origin stories', description: 'The papers that started a field.' },
  { id: 'fresh', name: 'Fresh', description: 'Published in the last year or so.' },
]

export const MODE_IDS = MODES.map((m) => m.id)

// The papers in one mode. `randomFive` is picked once per visit and used by
// Surprise me when every field is picked (or nothing is, which means all).
export function papersForMode(modeId, papers, picks, randomFive) {
  switch (modeId) {
    case 'surprise': {
      const picked = new Set(picks?.length ? picks : Object.keys(FIELDS))
      const others = papers.filter((p) => !picked.has(p.family))
      return others.length ? others : randomFive
    }
    case 'contested':
      return papers.filter((p) => Array.isArray(p.competing_evidence) && p.competing_evidence.length > 0)
    case 'fresh': {
      const thisYear = new Date().getFullYear()
      return papers.filter((p) => p.publication_year >= thisYear - 1)
    }
    default:
      return papers.filter((p) => Array.isArray(p.modes) && p.modes.includes(modeId))
  }
}
