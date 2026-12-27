import { useState } from 'react'
import { FIELDS } from '../fields.js'
import { DESIGN_LABELS, SUMMARY_LABELS, statusLabel, metaLine } from '../labels.js'

// One full-screen paper card in the For You feed.
export default function Card({ paper }) {
  const field = FIELDS[paper.family]
  // T2: saving is visual only. T5 makes it persist.
  const [saved, setSaved] = useState(false)

  const evidenceRows = [
    ['Design', DESIGN_LABELS[paper.evidence?.design]],
    ['Sample', paper.evidence?.sample],
    ['Status', statusLabel(paper.publication_type)],
    ['Summary', SUMMARY_LABELS[paper.summary_source]],
  ].filter(([, value]) => value)

  const meta = metaLine(paper)
  const minutes = paper.estimated_reading_time_minutes

  return (
    <article
      aria-label={paper.headline}
      data-paper-id={paper.id}
      className="flex min-h-full snap-start snap-always flex-col"
      style={{ background: field?.color }}
    >
      {/* Top bar */}
      <div className="flex h-[60px] shrink-0 items-center justify-between px-5">
        <p className="font-display text-[22px] font-extrabold tracking-tight" aria-hidden="true">
          et al.
        </p>
        {field && (
          <span className="rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold">
            {field.label}
          </span>
        )}
      </div>

      {/* Picture zone */}
      {/* Takes the space the text leaves, up to 250px (at least 96px). If even that
          does not fit, the card grows a little taller than the screen. */}
      <div className="flex max-h-[250px] min-h-[96px] grow-[1000] basis-0 items-center justify-center px-5 py-2">
        <img
          src={`/art/${paper.id}.svg`}
          alt={paper.headline}
          width="260"
          height="220"
          className="h-full max-h-[220px] w-auto max-w-[260px] object-contain"
        />
      </div>

      {/* White sheet */}
      <div className="flex shrink-0 grow flex-col rounded-t-[26px] bg-white p-5">
        {(meta || minutes) && (
          <div className="flex items-baseline justify-between gap-3 text-xs font-semibold text-muted">
            <p>{meta}</p>
            {minutes && <p className="shrink-0">{minutes} min</p>}
          </div>
        )}

        {/* Screens shorter than 700px get a 26px headline and slightly tighter
            spacing below, so every card fits without scrolling. */}
        <h2 className="mt-2 font-display text-[30px] leading-[1.05] font-extrabold [@media(max-height:699.98px)]:text-[26px]">
          {paper.headline}
        </h2>

        {paper.hook && (
          <p className="mt-2 font-serif text-[19px] leading-snug italic">{paper.hook}</p>
        )}

        {evidenceRows.length > 0 && (
          <dl className="mt-4 text-sm [@media(max-height:699.98px)]:mt-3">
            {evidenceRows.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-4 border-b border-rule py-2 first:border-t [@media(max-height:699.98px)]:py-1.5"
              >
                <dt className="text-muted">{label}</dt>
                <dd className="text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto flex items-center gap-3 pt-5 [@media(max-height:699.98px)]:pt-4">
          {/* T3 opens the full card from here. */}
          <button
            type="button"
            className="press h-14 flex-1 rounded-full bg-ink font-display text-lg font-bold text-white"
          >
            Tell me more
          </button>
          <button
            type="button"
            aria-pressed={saved}
            aria-label={saved ? 'Saved' : 'Save this paper'}
            onClick={() => setSaved((s) => !s)}
            className="press grid size-14 shrink-0 place-items-center rounded-full border-2 border-ink"
          >
            <BookmarkIcon filled={saved} />
          </button>
        </div>
      </div>
    </article>
  )
}

function BookmarkIcon({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1Z" />
    </svg>
  )
}
