import { FIELDS } from '../fields.js'

// Two-column masonry grid of paper tiles (more columns on wider screens).
// Tapping a tile opens that paper.
export default function PaperGrid({ papers, onOpen, label }) {
  return (
    <ul aria-label={label} className="columns-2 gap-3 sm:columns-3 lg:columns-4">
      {papers.map((paper) => {
        const field = FIELDS[paper.family]
        const meta = [field?.label, paper.publication_year].filter(Boolean).join(' · ')
        return (
          <li key={paper.id} className="mb-3 break-inside-avoid">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={(e) => onOpen(paper.id, e.currentTarget)}
              className="press block w-full rounded-[20px] p-3 text-left"
              style={{ background: field?.color }}
            >
              {/* Decorative here: the headline is right below it. */}
              <img
                src={`/art/${paper.id}.svg`}
                alt=""
                width="260"
                height="220"
                className="mx-auto h-auto max-h-[130px] w-auto max-w-full object-contain"
              />
              {meta && <span className="mt-2 block text-xs font-semibold">{meta}</span>}
              <span className="mt-1 block font-display text-[17px] leading-[1.15] font-bold">
                {paper.headline}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
