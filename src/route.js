import { MODE_IDS } from './modes.js'

// The URL hash says which view is showing, so links can be shared:
//   #/              For you
//   #/browse/who    Browse, in the "Who studied this?" mode
//   #/saved         Saved
//   #/about         About
//   #/paper/P006    One paper, opened
export function parseHash(hash, paperIds) {
  const [first, second] = hash.replace(/^#\/?/, '').split('/')
  if (first === 'browse') {
    return { view: 'browse', mode: MODE_IDS.includes(second) ? second : MODE_IDS[0] }
  }
  if (first === 'saved') return { view: 'saved' }
  if (first === 'about') return { view: 'about' }
  if (first === 'paper' && paperIds.has(second)) return { paper: second }
  return { view: 'foryou' }
}

export function viewHash(route) {
  if (route.view === 'browse') return `#/browse/${route.mode}`
  if (route.view === 'saved') return '#/saved'
  if (route.view === 'about') return '#/about'
  return '#/'
}
