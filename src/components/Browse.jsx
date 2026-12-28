import { useEffect, useRef } from 'react'
import { FIELDS } from '../fields.js'
import { MODES, papersForMode } from '../modes.js'
import PageHeader from './PageHeader.jsx'
import PaperGrid from './PaperGrid.jsx'

// Browse: pick a mode, see its papers as a grid.
export default function Browse({ papers, picks, randomFive, mode, onModeChange, onOpen, onChangeFields, changeFieldsRef }) {
  const current = MODES.find((m) => m.id === mode) ?? MODES[0]
  const list = papersForMode(current.id, papers, picks, randomFive)
  const chipRefs = useRef({})

  // Keep the selected chip in view (for example after opening a shared link).
  useEffect(() => {
    chipRefs.current[current.id]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [current.id])

  const allFields = !picks?.length || picks.length === Object.keys(FIELDS).length
  const description = (allFields && current.allFieldsDescription) || current.description
  const fieldNames = allFields ? 'all of them' : picks.map((f) => FIELDS[f].label).join(', ')

  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-cream">
      <div className="mx-auto max-w-[1100px] px-5 pt-6 pb-8">
        <PageHeader title="Browse" />

        <div className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-muted">
          <p>Your fields: {fieldNames}.</p>
          <button
            ref={changeFieldsRef}
            type="button"
            onClick={onChangeFields}
            className="-mx-1 min-h-11 px-1 font-semibold text-ink underline underline-offset-4"
          >
            Change fields
          </button>
        </div>

        <div
          role="group"
          aria-label="Modes"
          className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none]"
        >
          {MODES.map((m) => {
            const selected = m.id === current.id
            return (
              <button
                key={m.id}
                ref={(el) => (chipRefs.current[m.id] = el)}
                type="button"
                aria-pressed={selected}
                onClick={() => onModeChange(m.id)}
                className={`press h-11 shrink-0 rounded-full border-2 border-ink px-4 text-sm font-semibold whitespace-nowrap ${
                  selected ? 'bg-ink text-white' : ''
                }`}
              >
                {m.name}
              </button>
            )
          })}
        </div>

        <p className="mt-4 text-[15px]" aria-live="polite">
          {description}{' '}
          <span className="text-muted">
            {list.length} {list.length === 1 ? 'paper' : 'papers'}
          </span>
        </p>

        <div className="mt-4">
          <PaperGrid papers={list} onOpen={onOpen} label={current.name} />
        </div>

        {list.length < 3 && <p className="mt-2 text-sm text-muted">More papers coming soon.</p>}

        <div>
        <a
          href="#/about"
          className="mt-8 inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4"
        >
          About et al.
        </a>
        </div>
      </div>
    </main>
  )
}
