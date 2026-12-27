// Display text for coded data values, from the Data table in CLAUDE.md.

export const DESIGN_LABELS = {
  lab_experiment: 'Lab experiment',
  field_experiment: 'Field experiment',
  randomised_trial: 'Randomised trial',
  observational: 'Observational',
  lab_and_modelling: 'Lab + model',
}

export const SUBJECT_LABELS = {
  humans: 'Humans',
  animals: 'Animals',
  plants: 'Plants',
  physical_system: 'Physical system',
}

export const SUMMARY_LABELS = {
  abstract: 'From the abstract',
  full_text: 'From the full paper',
}

// `preprint` shows Preprint; anything else shows Peer reviewed.
export function statusLabel(publicationType) {
  if (!publicationType) return null
  return publicationType === 'preprint' ? 'Preprint' : 'Peer reviewed'
}

// "Science · 2019", skipping whichever part is missing.
export function metaLine(paper) {
  return [paper.publication_venue, paper.publication_year].filter(Boolean).join(' · ')
}

// Short neutral notes for Investigate. Papers with no specific issue get none.
export const INTEGRITY_NOTES = {
  contested_interpretation: 'Experts disagree on how to read this.',
  historical_preprint_updated: 'The authors have since posted an update on this result.',
}

// Rows for an evidence table, skipping any value that is missing.
// The card shows the short version; the opened card adds "Who".
export function evidenceRows(paper, { withWho = false } = {}) {
  const rows = [
    ['Design', DESIGN_LABELS[paper.evidence?.design]],
    withWho && ['Who', SUBJECT_LABELS[paper.evidence?.subjects]],
    ['Sample', paper.evidence?.sample],
    ['Status', statusLabel(paper.publication_type)],
    ['Summary', SUMMARY_LABELS[paper.summary_source]],
  ]
  return rows.filter((row) => row && row[1])
}
