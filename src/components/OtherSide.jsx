import SideDots from './SideDots.jsx'

// "The other side" of a contested card: other studies that point a different way.
// All text about the studies comes from the paper's own data.
export default function OtherSide({ paper, field, items, why, headingRef, onBack }) {
  const color = field?.color
  return (
    <div className="flex min-h-full flex-col bg-ink">
      {/* Ink band */}
      <div className="shrink-0 px-5 pt-6 pb-5">
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-[34px] leading-none font-extrabold tracking-tight"
              style={{ color }}
            >
              The other side
            </h3>
            <p className="mt-2 text-[15px] leading-snug text-white">
              Evidence that points a different way, from other studies.
            </p>
          </div>
          <div
            className="grid size-[72px] shrink-0 place-items-center rounded-full"
            style={{ background: color }}
          >
            <img src={`/art/${paper.id}.svg`} alt="" className="h-10 w-auto" />
          </div>
        </div>
        <div className="mt-4 flex justify-center">
          <SideDots active={1} color={color} />
        </div>
      </div>

      {/* White sheet */}
      <div className="flex grow flex-col rounded-t-[26px] bg-white p-5">
        <p className="font-display text-xl leading-tight font-bold">
          <span className="text-muted">Against:</span> {paper.headline}
        </p>

        <ul className="mt-4 space-y-3">
          {items.map((item, i) => (
            <li key={item.url ?? i} className="rounded-[18px] border-2 border-rule p-4">
              {item.year && (
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  style={{ background: color }}
                >
                  {item.year}
                </span>
              )}
              {item.title && <p className="mt-2 font-serif text-lg leading-snug">{item.title}</p>}
              {item.relationship && (
                <p className="mt-1.5 text-[15px] leading-snug">{item.relationship}</p>
              )}
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4"
                >
                  Open the source
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ul>

        {why.length > 0 && (
          <div className="mt-4 rounded-[18px] bg-track p-4">
            <h4 className="font-display text-[17px] font-bold">Why they can differ</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-snug">
              {why.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={onBack}
            className="press h-14 w-full rounded-full border-2 border-ink font-display text-lg font-bold"
          >
            Back to the finding
          </button>
        </div>
      </div>
    </div>
  )
}
