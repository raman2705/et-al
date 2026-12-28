import { useEffect, useId, useRef, useState } from 'react'
import { FIELDS } from '../fields.js'
import { evidenceRows, metaLine, INTEGRITY_NOTES } from '../labels.js'
import EvidenceTable from './EvidenceTable.jsx'
import { BookmarkIcon } from './Card.jsx'

const TABS = [
  { id: 'understand', label: 'Understand' },
  { id: 'investigate', label: 'Investigate' },
  { id: 'read', label: 'Read' },
]

const SLIDE_MS = 280

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

// The opened card: slides up over the feed with three tabs.
// Opens from "Tell me more". Closes with the X button or the Escape key.
// On desktop it is a 440px panel instead: `placement` "beside" puts it to the right
// of the For You card; "right" puts it at the right edge (over Browse and Saved).
export default function OpenedCard({ paper, onClose, saved, onToggleSave, placement = 'beside' }) {
  const field = FIELDS[paper.family]
  const [tab, setTab] = useState('understand')
  const [closing, setClosing] = useState(false)
  const closeButtonRef = useRef(null)
  const sheetRef = useRef(null)
  const tabsTopRef = useRef(null)
  const tabRefs = useRef({})
  const id = useId()
  const dialogRef = useRef(null)

  // Slide down, then tell the parent to remove it.
  function requestClose() {
    if (closing) return
    setClosing(true)
    setTimeout(onClose, prefersReducedMotion() ? 0 : SLIDE_MS)
  }

  // Focus the close button once, when the card opens.
  useEffect(() => {
    closeButtonRef.current?.focus({ preventScroll: true })
  }, [])

  // Close on Escape.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') requestClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  function selectTab(tabId, { focus = false } = {}) {
    setTab(tabId)
    if (focus) tabRefs.current[tabId]?.focus()
    // If the reader has scrolled past the tabs, bring the new tab's start into view.
    const sheet = sheetRef.current
    const top = tabsTopRef.current?.offsetTop ?? 0
    if (sheet && sheet.scrollTop > top) sheet.scrollTop = top
  }

  // Desktop: a click outside the panel closes it.
  // (The page behind is inert, so such clicks land on the page body.)
  useEffect(() => {
    const onPointer = (e) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target)) requestClose()
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  })

  // Arrow keys move between tabs, as screen reader users expect.
  function onTabKeyDown(e) {
    const i = TABS.findIndex((t) => t.id === tab)
    const next = {
      ArrowRight: TABS[(i + 1) % TABS.length],
      ArrowLeft: TABS[(i - 1 + TABS.length) % TABS.length],
      Home: TABS[0],
      End: TABS[TABS.length - 1],
    }[e.key]
    if (next) {
      e.preventDefault()
      selectTab(next.id, { focus: true })
    }
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-headline`}
      className={`fixed inset-0 z-50 flex flex-col desk:top-14 desk:w-[440px] ${
        placement === 'beside'
          ? 'desk:right-auto desk:left-[calc(50%-2px)]'
          : 'desk:left-auto desk:shadow-[-8px_0_32px_rgba(18,18,18,0.18)]'
      } ${closing ? 'sheet-out' : 'sheet-in'}`}
      style={{ background: field?.color }}
    >
      {/* Colour strip with a small drawing and the close button */}
      <div className="flex h-[104px] shrink-0 items-center justify-between px-5">
        <img
          src={`/art/${paper.id}.svg`}
          alt={paper.headline}
          width="96"
          height="80"
          className="h-20 w-auto"
        />
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-pressed={saved}
            aria-label={saved ? 'Saved' : 'Save this paper'}
            onClick={() => onToggleSave(paper.id)}
            className="press grid size-12 place-items-center rounded-full border-2 border-ink"
          >
            <BookmarkIcon filled={saved} />
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={requestClose}
            aria-label="Close"
            className="press grid size-12 place-items-center rounded-full bg-ink text-white"
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      {/* White sheet. This part scrolls. */}
      <div
        ref={sheetRef}
        className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-t-[26px] bg-white px-5 pb-12"
      >
        <p className="pt-5 text-xs font-semibold text-muted">{metaLine(paper)}</p>
        <h2
          id={`${id}-headline`}
          className="mt-2 font-display text-[23px] leading-[1.1] font-extrabold"
        >
          {paper.headline}
        </h2>

        {/* Tab switcher. Sticks to the top while you scroll. */}
        <div ref={tabsTopRef} />
        <div className="sticky top-0 z-10 -mx-5 bg-white px-5 pt-4 pb-3">
          <div
            role="tablist"
            aria-label="About this paper"
            onKeyDown={onTabKeyDown}
            className="grid grid-cols-3 gap-1 rounded-full bg-track p-1"
          >
            {TABS.map((t) => {
              const selected = t.id === tab
              return (
                <button
                  key={t.id}
                  ref={(el) => (tabRefs.current[t.id] = el)}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls={`${id}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(t.id)}
                  className={`h-11 rounded-full text-sm font-semibold ${
                    selected ? 'bg-ink text-white' : 'text-ink'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${tab}`}
          tabIndex={0}
          className="mt-3 rounded-sm"
        >
          {tab === 'understand' && <Understand paper={paper} color={field?.color} />}
          {tab === 'investigate' && <Investigate paper={paper} />}
          {tab === 'read' && <Read paper={paper} />}
        </div>
      </div>
    </div>
  )
}

function SectionHeading({ children }) {
  return <h3 className="font-display text-[19px] font-bold">{children}</h3>
}

function Understand({ paper, color }) {
  const findings = paper.key_findings ?? []
  return (
    <div className="space-y-6">
      <div className="space-y-4 font-serif">
        {paper.short_summary && (
          <p className="text-[20px] leading-[1.45]">{paper.short_summary}</p>
        )}
        {paper.deeper_explanation && (
          <p className="text-[18px] leading-[1.55]">{paper.deeper_explanation}</p>
        )}
      </div>

      {paper.why_it_matters && (
        <section className="rounded-[18px] p-5" style={{ background: color }}>
          <h3 className="text-xs font-semibold tracking-wide uppercase">Why it matters</h3>
          <p className="mt-1 font-display text-[19px] leading-snug font-bold">
            {paper.why_it_matters}
          </p>
        </section>
      )}

      {findings.length > 0 && (
        <section>
          <SectionHeading>Key findings</SectionHeading>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-relaxed">
            {findings.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function Investigate({ paper }) {
  const limitations = paper.limitations ?? []
  const authors = paper.authors ?? []
  const integrityNote = INTEGRITY_NOTES[paper.integrity_status]
  const meta = metaLine(paper)

  return (
    <div className="space-y-6">
      <EvidenceTable rows={evidenceRows(paper, { withWho: true })} />

      {paper.research_methodology && (
        <section>
          <SectionHeading>How they studied it</SectionHeading>
          <p className="mt-2 font-serif text-[18px] leading-[1.55]">
            {paper.research_methodology}
          </p>
        </section>
      )}

      {limitations.length > 0 && (
        <section className="rounded-[18px] bg-track p-5">
          <SectionHeading>What this doesn't show</SectionHeading>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-relaxed">
            {limitations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>
      )}

      {(paper.original_paper_title || authors.length > 0 || meta) && (
        <section>
          <SectionHeading>The paper</SectionHeading>
          {paper.original_paper_title && (
            <p className="mt-2 font-serif text-[18px] leading-[1.45]">
              {paper.original_paper_title}
            </p>
          )}
          {authors.length > 0 && (
            <p className="mt-2 text-sm leading-relaxed">{authors.join(', ')}</p>
          )}
          {meta && <p className="mt-1 text-sm text-muted">{meta}</p>}
        </section>
      )}

      {integrityNote && (
        <p className="rounded-[14px] border border-rule p-4 text-sm leading-relaxed">
          <span className="font-semibold">Note: </span>
          {integrityNote}
        </p>
      )}
    </div>
  )
}

function Read({ paper }) {
  return (
    <div>
      <p className="font-serif text-[18px] leading-[1.55]">
        You've had the short version. The original paper has the full method, the data and the
        authors' own caveats.
      </p>

      {paper.original_paper_url && (
        <a
          href={paper.original_paper_url}
          target="_blank"
          rel="noopener noreferrer"
          className="press mt-6 flex h-14 items-center justify-center rounded-full bg-ink font-display text-lg font-bold text-white"
        >
          Read the paper
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}

      {/* Skip "Free full text" when it is the same page as "Read the paper". */}
      {paper.open_access_full_text_url &&
        paper.open_access_full_text_url !== paper.original_paper_url && (
        <a
          href={paper.open_access_full_text_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
        >
            Free full text
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}

      {paper.doi && <p className="mt-4 text-xs break-all text-muted">DOI: {paper.doi}</p>}
    </div>
  )
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}
