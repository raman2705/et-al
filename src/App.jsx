import { useState } from 'react'
import papers from './data/papers.json'
import { FIELDS } from './fields.js'
import Feed from './components/Feed.jsx'
import BottomNav from './components/BottomNav.jsx'

export default function App() {
  const [activeId, setActiveId] = useState(papers[0]?.id)
  const activePaper = papers.find((p) => p.id === activeId)
  const accent = FIELDS[activePaper?.family]?.color

  return (
    <div className="flex h-dvh flex-col">
      <h1 className="sr-only">et al.</h1>
      <Feed papers={papers} onActiveChange={setActiveId} />
      <BottomNav active="foryou" accent={accent} />
    </div>
  )
}
