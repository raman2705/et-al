import { useEffect, useLayoutEffect, useRef } from 'react'
import Card from './Card.jsx'

// Vertical scroll-snap feed, one card per screen.
// Tells the parent which paper is on screen, so the nav can match its colour.
export default function Feed({ papers, startId, onActiveChange, onOpen, savedIds, onToggleSave, guesses, onGuess }) {
  const ref = useRef(null)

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
      className="relative min-h-0 flex-1 snap-y snap-mandatory overflow-y-auto overscroll-contain"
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
