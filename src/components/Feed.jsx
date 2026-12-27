import { useEffect, useRef } from 'react'
import Card from './Card.jsx'

// Vertical scroll-snap feed, one card per screen.
// Tells the parent which paper is on screen, so the nav can match its colour.
export default function Feed({ papers, onActiveChange, onOpen }) {
  const ref = useRef(null)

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
      className="min-h-0 flex-1 snap-y snap-mandatory overflow-y-auto overscroll-contain"
    >
      {papers.map((paper) => (
        <Card key={paper.id} paper={paper} onOpen={onOpen} />
      ))}
    </div>
  )
}
