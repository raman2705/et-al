import papers from './data/papers.json'
import { FIELDS } from './fields.js'

// T1: a plain check page. Every paper's drawing and headline, to prove
// the data, art, fonts and colours all load. Replaced by the feed in T2.
export default function App() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <h1 className="font-display text-5xl font-extrabold tracking-tight">et al.</h1>
      <p className="mt-2 text-muted">{papers.length} papers loaded</p>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {papers.map((paper) => {
          const field = FIELDS[paper.family]
          return (
            <li key={paper.id} className="overflow-hidden rounded-[20px] bg-white">
              <div
                className="flex h-44 items-center justify-center"
                style={{ background: field?.color }}
              >
                <img src={`/art/${paper.id}.svg`} alt={paper.headline} className="h-36 w-auto" />
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold text-muted">
                  {paper.id} · {field?.label ?? paper.family}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold leading-tight">
                  {paper.headline}
                </h2>
                {paper.hook && (
                  <p className="mt-2 font-serif text-base italic">{paper.hook}</p>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
