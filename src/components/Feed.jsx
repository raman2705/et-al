import { useEffect, useLayoutEffect, useRef } from 'react'
import Card from './Card.jsx'

// Up and down move between cards; left and right switch sides on contested cards.
const STEPS = { ArrowDown: 1, ArrowUp: -1 }
const SIDE_STEPS = { ArrowRight: 1, ArrowLeft: -1 }

// Vertical scroll-snap feed, one card per screen.
// Tells the parent which paper is on screen, so the nav can match its colour.
// On desktop the card is phone-width and `accent` (the current card's colour)
// fills the screen behind it. `shifted` moves the card left to make room for
// the opened card's side panel.
export default function Feed({
  papers,
  startId,
  onActiveChange,
  onOpen,
  savedIds,
  onToggleSave,
  guesses,
  onGuess,
  accent,
  shifted,
  keysEnabled,
}) {
  const ref = useRef(null)
  // The card the last arrow press is heading to, so quick presses don't skip or stall.
  const pending = useRef({ index: null, at: 0 })

  // Arrow keys: up and down move to the next or previous card.
  useEffect(() => {
    if (!keysEnabled) return
    const onKey = (e) => {
      const step = STEPS[e.key]
      const sideStep = SIDE_STEPS[e.key]
      if ((!step && !sideStep) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"], [role="tablist"]'))
        return
      const root = ref.current
      if (!root) return
      const cards = [...root.querySelectorAll('[data-paper-id]')]
      const recent = pending.current.index !== null && performance.now() - pending.current.at < 600
      const current = recent
        ? pending.current.index
        : cards.findLastIndex((card) => card.offsetTop <= root.scrollTop + 2)
      e.preventDefault()
      if (sideStep) {
        cards[current]?.dispatchEvent(new CustomEvent('etal:side', { detail: sideStep }))
        return
      }
      const next = Math.min(cards.length - 1, Math.max(0, current + step))
      if (next === current) return
      pending.current = { index: next, at: performance.now() }
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      root.scrollTo({ top: cards[next].offsetTop, behavior: reduce ? 'auto' : 'smooth' })
      // If focus was on the card we left, bring it along so Tab continues from here.
      if (root.contains(document.activeElement)) cards[next].focus({ preventScroll: true })
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [keysEnabled])

  // Coming back from Browse or Saved: start at the card you were last on.
  useLayoutEffect(() => {
    const root = ref.current
    const card = startId && root?.querySelector(`[data-paper-id="${startId}"]`)
    if (card) root.scrollTop = card.offsetTop
    // Only when the feed first appears.
  }, [])

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onActiveChange(entry.target.dataset.paperId)
        }
      },
      { root, threshold: 0.6 },
    )
    root.querySelectorAll('[data-paper-id]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [papers, onActiveChange])

  return (
    <div
      ref={ref}
      className={`relative min-h-0 flex-1 snap-y snap-mandatory overflow-y-auto overscroll-contain transition-colors duration-300 desk:[scrollbar-width:none] ${
        shifted ? 'desk:[&>article]:-translate-x-[228px]' : ''
      }`}
      style={{ background: accent }}
    >
      {papers.map((paper) => (
        <Card
          key={paper.id}
          paper={paper}
          onOpen={onOpen}
          saved={savedIds.has(paper.id)}
          onToggleSave={onToggleSave}
          answered={paper.id in guesses}
          picked={guesses[paper.id] ?? null}
          onGuess={onGuess}
        />
      ))}
    </div>
  )
}
