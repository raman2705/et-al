import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import papers from './data/papers.json'
import { FIELDS } from './fields.js'
import { loadPicks, savePicks, forYouOrder, shuffle } from './picks.js'
import { loadSaved, writeSaved } from './saved.js'
import { loadGuesses, writeGuesses } from './guesses.js'
import { parseHash, viewHash } from './route.js'
import Onboarding from './components/Onboarding.jsx'
import Feed from './components/Feed.jsx'
import Browse from './components/Browse.jsx'
import Saved from './components/Saved.jsx'
import About from './components/About.jsx'
import BottomNav from './components/BottomNav.jsx'
import OpenedCard from './components/OpenedCard.jsx'

const PAPER_IDS = new Set(papers.map((p) => p.id))
const byId = Object.fromEntries(papers.map((p) => [p.id, p]))

// What the hash means. `base` is the view underneath; `paper` is the opened paper, if any.
function readRoute(previousBase) {
  const parsed = parseHash(window.location.hash, PAPER_IDS)
  if (parsed.paper) return { base: previousBase ?? { view: 'foryou' }, paper: parsed.paper }
  return { base: parsed, paper: null }
}

export default function App() {
  // null until onboarding is done on this device.
  const [picks, setPicks] = useState(loadPicks)
  const [editingFields, setEditingFields] = useState(false)
  // The For You order and Surprise me's random five are picked once per visit, then kept.
  const [order, setOrder] = useState(() => (picks ? forYouOrder(papers, picks) : []))
  const [randomFive] = useState(() => shuffle(papers).slice(0, 5))
  const [activeId, setActiveId] = useState(() => order[0]?.id)
  const [saved, setSaved] = useState(() => loadSaved(PAPER_IDS))
  const [route, setRoute] = useState(() => readRoute())
  const [guesses, setGuesses] = useState(loadGuesses)

  const openerRef = useRef(null)
  const pushedPaperRef = useRef(false)
  const changeFieldsRef = useRef(null)
  // Browse opens on the mode you last looked at.
  const lastModeRef = useRef('surprise')

  // Follow the hash when it changes (our own links, or the browser's back and forward).
  useEffect(() => {
    const onHash = () => setRoute((r) => readRoute(r.base))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function go(hash, { replace = false } = {}) {
    if (replace) {
      window.history.replaceState(null, '', hash)
      setRoute((r) => readRoute(r.base))
    } else {
      window.location.hash = hash
    }
  }

  const savedIds = useMemo(() => new Set(saved), [saved])
  const toggleSave = useCallback((id) => {
    setSaved((list) => {
      const next = list.includes(id) ? list.filter((x) => x !== id) : [id, ...list]
      writeSaved(next)
      return next
    })
  }, [])

  // Remember each guess (or skip), so a card isn't asked twice.
  const recordGuess = useCallback((id, option) => {
    setGuesses((all) => {
      const next = { ...all, [id]: option }
      writeGuesses(next)
      return next
    })
  }, [])

  const activePaper = byId[activeId]
  const openPaper = byId[route.paper]
  const accent = FIELDS[activePaper?.family]?.color

  function finishOnboarding(chosen) {
    savePicks(chosen)
    const newOrder = forYouOrder(papers, chosen)
    setPicks(chosen)
    setOrder(newOrder)
    setActiveId(newOrder[0]?.id)
    if (editingFields) {
      setEditingFields(false)
      go('#/')
    }
  }

  function cancelChangeFields() {
    setEditingFields(false)
    requestAnimationFrame(() => changeFieldsRef.current?.focus())
  }

  // `opener` is the button that was pressed, so focus can go back to it on close.
  const open = useCallback((id, opener) => {
    openerRef.current = opener ?? document.activeElement
    pushedPaperRef.current = true
    window.location.hash = `#/paper/${id}`
  }, [])

  // If we opened it, step back in history (so the browser's back button agrees);
  // if it came from a shared link, swap the hash for the view underneath.
  const close = useCallback(() => {
    if (pushedPaperRef.current) window.history.back()
    else {
      window.history.replaceState(null, '', viewHash(route.base))
      setRoute((r) => ({ base: r.base, paper: null }))
    }
  }, [route.base])

  useEffect(() => {
    if (route.base.view === 'browse') lastModeRef.current = route.base.mode
  }, [route.base])

  // The browser tab title follows what's on screen.
  useEffect(() => {
    const titles = { browse: 'Browse', saved: 'Saved', about: 'About' }
    const paper = byId[route.paper]
    const page = paper ? paper.headline : titles[route.base.view]
    document.title = page ? `${page} · et al.` : 'et al. · Real research, one card at a time'
  }, [route])

  // When the paper closes (by any route), put focus back on what opened it.
  useEffect(() => {
    if (route.paper) return
    pushedPaperRef.current = false
    const opener = openerRef.current
    openerRef.current = null
    if (opener) requestAnimationFrame(() => opener.focus?.({ preventScroll: true }))
  }, [route.paper])

  if (!picks) return <Onboarding papers={papers} onDone={finishOnboarding} />

  const { view } = route.base
  const blocked = Boolean(openPaper) || editingFields

  function navigate(id) {
    if (id === 'foryou') go('#/')
    if (id === 'saved') go('#/saved')
    if (id === 'browse') go(`#/browse/${route.base.mode ?? lastModeRef.current}`)
  }

  return (
    <>
      {/* While a card or the field picker is open, the page behind can't be reached
          by keyboard or screen reader. */}
      <div className="flex h-dvh flex-col" inert={blocked ? true : undefined}>
        {view === 'foryou' && (
          <>
            <h1 className="sr-only">et al.</h1>
            <Feed
              papers={order}
              startId={activeId}
              onActiveChange={setActiveId}
              onOpen={open}
              savedIds={savedIds}
              onToggleSave={toggleSave}
              guesses={guesses}
              onGuess={recordGuess}
              accent={accent}
              shifted={Boolean(openPaper)}
              keysEnabled={!blocked}
            />
          </>
        )}
        {view === 'browse' && (
          <Browse
            papers={papers}
            picks={picks}
            randomFive={randomFive}
            mode={route.base.mode}
            onModeChange={(mode) => go(`#/browse/${mode}`, { replace: true })}
            onOpen={open}
            onChangeFields={() => setEditingFields(true)}
            changeFieldsRef={changeFieldsRef}
          />
        )}
        {view === 'saved' && (
          <Saved papers={saved.map((id) => byId[id]).filter(Boolean)} onOpen={open} />
        )}
        {view === 'about' && <About />}
        <BottomNav active={view} accent={accent} onNavigate={navigate} />
      </div>

      {openPaper && (
        <OpenedCard
          key={openPaper.id}
          paper={openPaper}
          onClose={close}
          saved={savedIds.has(openPaper.id)}
          onToggleSave={toggleSave}
          placement={view === 'foryou' ? 'beside' : 'right'}
        />
      )}

      {editingFields && (
        <div role="dialog" aria-modal="true" aria-label="Change fields" className="fixed inset-0 z-50">
          <Onboarding
            papers={papers}
            initialPicks={picks}
            onDone={finishOnboarding}
            onCancel={cancelChangeFields}
          />
        </div>
      )}
    </>
  )
}
