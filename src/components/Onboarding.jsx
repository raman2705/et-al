import { useState } from 'react'
import { FIELDS } from '../fields.js'

// The four drawings in the row at the top, each slightly tilted.
const HERO = [
  { id: 'P001', tilt: -8 },
  { id: 'P004', tilt: 6 },
  { id: 'P006', tilt: -4 },
  { id: 'P012', tilt: 8 },
]

// First-visit screen: pick the fields you're curious about.
export default function Onboarding({ papers, onDone }) {
  const [picked, setPicked] = useState([])
  const byId = Object.fromEntries(papers.map((p) => [p.id, p]))

  function toggle(family) {
    setPicked((list) =>
      list.includes(family) ? list.filter((f) => f !== family) : [...list, family],
    )
  }

  return (
    <main className="h-dvh overflow-y-auto bg-cream">
      <div className="mx-auto flex min-h-full max-w-[420px] flex-col items-center justify-center px-6 py-10 text-center">
        <div className="flex justify-center pl-4">
          {HERO.map(({ id, tilt }) => {
            const paper = byId[id]
            if (!paper) return null
            return (
              <div
                key={id}
                className="-ml-4 grid size-[84px] place-items-center rounded-full border-4 border-cream"
                style={{ background: FIELDS[paper.family]?.color, transform: `rotate(${tilt}deg)` }}
              >
                <img src={`/art/${id}.svg`} alt={paper.headline} className="h-12 w-auto" />
              </div>
            )
          })}
        </div>

        <h1 className="mt-8 font-display text-[68px] leading-none font-extrabold tracking-tight">
          et al.
        </h1>
        <p className="mt-4 font-display text-[22px] leading-tight font-bold">
          Real research, one card at a time.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed">
          Pick what you're curious about. We'll still surprise you now and then.
        </p>

        <ul className="mt-7 flex flex-wrap justify-center gap-2.5" aria-label="Fields">
          {Object.entries(FIELDS).map(([family, field]) => {
            const on = picked.includes(family)
            return (
              <li key={family}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(family)}
                  className="press inline-flex h-[46px] items-center gap-1.5 rounded-full border-2 border-ink px-4 text-[15px] font-semibold"
                  style={{ background: on ? field.color : 'transparent' }}
                >
                  {on && <TickIcon />}
                  {field.label}
                </button>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => onDone(picked)}
          className="press mt-9 h-14 w-full rounded-full bg-ink font-display text-lg font-bold text-white"
        >
          Start reading
        </button>
        <p className="mt-3 text-[13px] text-muted">
          No account needed. Your picks stay on this device.
        </p>
      </div>
    </main>
  )
}

function TickIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}
