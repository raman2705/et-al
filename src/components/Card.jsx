import { useEffect, useRef } from 'react'
import { FIELDS } from '../fields.js'
import { guessFor } from '../guesses.js'
import { evidenceRows, metaLine } from '../labels.js'
import EvidenceTable from './EvidenceTable.jsx'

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

  const meta = metaLine(paper)
  const minutes = paper.estimated_reading_time_minutes

  return (
    <article
      aria-label={asking ? 'Guess before you see' : paper.headline}
      data-paper-id={paper.id}
      tabIndex={-1}
      className="flex min-h-full snap-start snap-always flex-col outline-none transition-transform duration-300 desk:mx-auto desk:w-[420px]"
      style={{ background: field?.color }}
    >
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

            <EvidenceTable
              rows={evidenceRows(paper)}
              tight
              className="mt-4 short:mt-3"
            />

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
