import { useCallback, useRef, useState } from 'react'
import papers from './data/papers.json'
import { FIELDS } from './fields.js'
import { loadPicks, savePicks, forYouOrder } from './picks.js'
import Onboarding from './components/Onboarding.jsx'
import Feed from './components/Feed.jsx'
import BottomNav from './components/BottomNav.jsx'
import OpenedCard from './components/OpenedCard.jsx'

export default function App() {
  // null until onboarding is done on this device.
  const [picks, setPicks] = useState(loadPicks)
  // The For You order is shuffled once per visit, here, and then kept.
  const [order, setOrder] = useState(() => (picks ? forYouOrder(papers, picks) : []))
  const [activeId, setActiveId] = useState(() => order[0]?.id)
  const [openId, setOpenId] = useState(null)
  const openerRef = useRef(null)

  const activePaper = papers.find((p) => p.id === activeId)
  const openPaper = papers.find((p) => p.id === openId)
  const accent = FIELDS[activePaper?.family]?.color

  function finishOnboarding(chosen) {
    savePicks(chosen)
    const newOrder = forYouOrder(papers, chosen)
    setPicks(chosen)
    setOrder(newOrder)
    setActiveId(newOrder[0]?.id)
  }

  // `opener` is the button that was pressed, so focus can go back to it on close.
  const open = useCallback((id, opener) => {
    openerRef.current = opener ?? document.activeElement
    setOpenId(id)
  }, [])

  const close = useCallback(() => {
    setOpenId(null)
    requestAnimationFrame(() => openerRef.current?.focus?.({ preventScroll: true }))
  }, [])

  if (!picks) return <Onboarding papers={papers} onDone={finishOnboarding} />

  return (
    <>
      <h1 className="sr-only">et al.</h1>
      {/* While a card is open, the feed behind it can't be reached by keyboard or screen reader. */}
      <div className="flex h-dvh flex-col" inert={openPaper ? true : undefined}>
        <Feed papers={order} onActiveChange={setActiveId} onOpen={open} />
        <BottomNav active="foryou" accent={accent} />
      </div>
      {openPaper && <OpenedCard key={openPaper.id} paper={openPaper} onClose={close} />}
    </>
  )
}
