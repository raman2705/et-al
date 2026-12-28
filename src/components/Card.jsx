import { useEffect, useRef, useState } from 'react'
import { FIELDS } from '../fields.js'
import { guessFor } from '../guesses.js'
import { evidenceRows, metaLine } from '../labels.js'
import { competingFor, whyTheyDiffer } from '../contested.js'
import EvidenceTable from './EvidenceTable.jsx'
import OtherSide from './OtherSide.jsx'
import SideDots from './SideDots.jsx'

// One full-screen paper card in the For You feed.
// Guess cards first ask their question; `answered` and `picked` say what the
// reader did (picked is the option, or null if they skipped).
export default function Card({ paper, onOpen, saved, onToggleSave, answered, picked, onGuess }) {
  const field = FIELDS[paper.family]
  const guess = guessFor(paper)
  const asking = Boolean(guess) && !answered
  const resultRef = useRef(null)
  const headlineRef = useRef(null)
  const justAnswered = useRef(false)

  // The guess buttons disappear once used, so move focus to what replaced them:
  // the result line, or the headline after a skip.
  useEffect(() => {
    if (!answered || !justAnswered.current) return
    justAnswered.current = false
    const target = picked ? resultRef.current : headlineRef.current
    target?.focus({ preventScroll: true })
  }, [answered, picked])

  function answer(option) {
    justAnswered.current = true
    onGuess(paper.id, option)
  }

  // Contested cards have two sides, side by side in a row you can swipe.
  // (A guess card asks its question first; the sides appear after.)
  const competing = asking ? [] : competingFor(paper)
  const contested = competing.length > 0
  const [side, setSide] = useState(0)
  const articleRef = useRef(null)
  const sidesRef = useRef(null)
  const sidesButtonRef = useRef(null)
  const otherHeadingRef = useRef(null)
  const switching = useRef({ to: null, timer: 0 })
  const focusAfterSwitch = useRef(null)

  function showSide(next, { moveFocus = true } = {}) {
    const row = sidesRef.current
    if (!row || next === side) return
    // While the row glides over, ignore its scroll events so the side doesn't flicker.
    clearTimeout(switching.current.timer)
    switching.current = { to: next, timer: setTimeout(() => (switching.current.to = null), 900) }
    focusAfterSwitch.current = moveFocus ? next : null
    setSide(next)
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    row.scrollTo({ left: next * row.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
  }

  // A swipe: work out which side is now showing.
  function onSidesScroll(e) {
    const row = e.currentTarget
    const { to } = switching.current
    if (to !== null) {
      if (Math.abs(row.scrollLeft - to * row.clientWidth) < 2) switching.current.to = null
      return
    }
    setSide(Math.round(row.scrollLeft / row.clientWidth))
  }

  // After a button switch, focus the start of the side you moved to.
  useEffect(() => {
    const target = focusAfterSwitch.current
    if (target === null) return
    focusAfterSwitch.current = null
    const el = target === 1 ? otherHeadingRef.current : sidesButtonRef.current
    el?.focus({ preventScroll: true })
  }, [side])

  // Left and right arrow keys (sent by the feed) switch sides.
  useEffect(() => {
    const el = articleRef.current
    if (!el || !contested) return
    const onSideKey = (e) => showSide(Math.min(1, Math.max(0, side + e.detail)))
    el.addEventListener('etal:side', onSideKey)
    return () => el.removeEventListener('etal:side', onSideKey)
  })

  const meta = metaLine(paper)
  const minutes = paper.estimated_reading_time_minutes

  // The card's normal side: top bar, picture and white sheet.
  const findingSide = (
    <>
      {/* Top bar */}
      <div className="flex h-[60px] shrink-0 items-center justify-between px-5">
        {/* On desktop the wordmark is in the top bar instead. */}
        <p
          className="font-display text-[22px] font-extrabold tracking-tight desk:invisible"
          aria-hidden="true"
        >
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
      <div className="flex max-h-[250px] min-h-[96px] grow-[1000] basis-0 flex-col items-center justify-center gap-2 px-5 py-2">
        {/* After a guess: the result, as a white pill above the drawing. It sits here,
            not in the sheet, so the drawing shrinks to make room and the card still fits. */}
        {guess && picked && !asking && (
          <p
            ref={resultRef}
            tabIndex={-1}
            className="shrink-0 rounded-full bg-white px-3 py-1.5 text-center text-sm font-semibold"
          >
            You guessed {picked}.{' '}
            {picked === guess.answer ? 'You called it.' : 'It went the other way.'}
          </p>
        )}
        <img
          src={`/art/${paper.id}.svg`}
          alt={asking ? '' : paper.headline}
          width="260"
          height="220"
          className="max-h-[220px] min-h-0 w-auto max-w-[260px] flex-1 object-contain"
        />
        {contested && (
          <div className="flex shrink-0 items-center gap-3">
            <SideDots active={0} />
            {/* The pill is also a button, for anyone who can't swipe. */}
            <button
              ref={sidesButtonRef}
              type="button"
              onClick={() => showSide(1)}
              aria-label="2 sides: show the other side"
              className="press -my-2 flex h-11 items-center"
            >
              <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
                2 sides · swipe →
              </span>
            </button>
          </div>
        )}
      </div>

      {/* White sheet */}
      <div className="flex shrink-0 grow flex-col rounded-t-[26px] bg-white p-5">
        {asking ? (
          <GuessPrompt guess={guess} onAnswer={answer} />
        ) : (
          <>
            {(meta || minutes) && (
              <div className="flex items-baseline justify-between gap-3 text-xs font-semibold text-muted">
                <p>{meta}</p>
                {minutes && <p className="shrink-0">{minutes} min</p>}
              </div>
            )}

            {/* Screens shorter than 740px get a 26px headline and slightly tighter
                spacing below, so every card fits without scrolling. */}
            <h2
              ref={headlineRef}
              tabIndex={-1}
              className="mt-2 font-display text-[30px] leading-[1.05] font-extrabold short:text-[26px]"
            >
              {paper.headline}
            </h2>

            {paper.hook && (
              <p className="mt-2 font-serif text-[19px] leading-snug italic">{paper.hook}</p>
            )}

            <EvidenceTable rows={evidenceRows(paper)} tight className="mt-4 short:mt-3" />

            <div className="mt-auto flex items-center gap-3 pt-5 short:pt-4">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(e) => onOpen(paper.id, e.currentTarget)}
                className="press h-14 flex-1 rounded-full bg-ink font-display text-lg font-bold text-white"
              >
                Tell me more
              </button>
              <button
                type="button"
                aria-pressed={saved}
                aria-label={saved ? 'Saved' : 'Save this paper'}
                onClick={() => onToggleSave(paper.id)}
                className="press grid size-14 shrink-0 place-items-center rounded-full border-2 border-ink"
              >
                <BookmarkIcon filled={saved} />
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )

  return (
    <article
      aria-label={asking ? 'Guess before you see' : paper.headline}
      ref={articleRef}
      data-paper-id={paper.id}
      tabIndex={-1}
      className="relative flex min-h-full snap-start snap-always flex-col outline-none transition-transform duration-300 desk:mx-auto desk:w-[420px]"
      style={{ background: field?.color }}
    >
      {contested ? (
        <div
          ref={sidesRef}
          onScroll={onSidesScroll}
          className="grid flex-1 auto-cols-[100%] grid-flow-col snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
        >
          <div
            className="flex snap-start snap-always flex-col"
            inert={side !== 0 ? true : undefined}
          >
            {findingSide}
          </div>
          {/* The other side scrolls on its own if it is taller than the card. */}
          <div className="relative snap-start snap-always" inert={side !== 1 ? true : undefined}>
            <div className="absolute inset-0 overflow-y-auto">
              <OtherSide
                paper={paper}
                field={field}
                items={competing}
                why={whyTheyDiffer(paper)}
                headingRef={otherHeadingRef}
                onBack={() => showSide(0)}
              />
            </div>
          </div>
        </div>
      ) : (
        findingSide
      )}

      {/* Desktop: a round arrow beside the card switches sides. */}
      {contested && (
        <button
          type="button"
          onClick={() => showSide(side === 0 ? 1 : 0, { moveFocus: false })}
          aria-label={side === 0 ? 'Show the other side' : 'Back to the finding'}
          className={`press absolute top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-ink text-white desk:grid ${
            side === 0 ? '-right-16' : '-left-16'
          }`}
        >
          <ArrowIcon back={side === 1} />
        </button>
      )}
    </article>
  )
}

// The question side of a guess card.
function GuessPrompt({ guess, onAnswer }) {
  return (
    <div className="flex grow flex-col">
      <p className="self-start rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
        Before you look
      </p>
      <h2 className="mt-3 font-display text-[27px] leading-[1.1] font-extrabold">
        {guess.question}
      </h2>
      <div className="mt-auto pt-6">
        <div className="flex gap-3">
          {guess.options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onAnswer(option)}
              className="press h-14 flex-1 rounded-full border-2 border-ink font-display text-lg font-bold"
            >
              {option}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onAnswer(null)}
          className="mx-auto mt-2 block min-h-11 px-3 text-[15px] font-semibold underline underline-offset-4"
        >
          Skip, just tell me
        </button>
      </div>
    </div>
  )
}

function ArrowIcon({ back }) {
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
      strokeLinejoin="round"
      style={back ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function BookmarkIcon({ filled }) {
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
