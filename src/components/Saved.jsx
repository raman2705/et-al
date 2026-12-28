import PageHeader from './PageHeader.jsx'
import PaperGrid from './PaperGrid.jsx'

// Saved: the same grid as Browse, with the papers you bookmarked (newest first).
export default function Saved({ papers, onOpen }) {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-cream">
      <div className="mx-auto max-w-[1100px] px-5 pt-6 pb-8">
        <PageHeader title="Saved" />
        {papers.length ? (
          <div className="mt-6">
            <PaperGrid papers={papers} onOpen={onOpen} label="Saved papers" />
          </div>
        ) : (
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed">
            Nothing saved yet. Tap the bookmark on any card to keep it here.
          </p>
        )}

        <div>
        <a
          href="#/about"
          className="mt-8 inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4"
        >
          About et al.
        </a>
        </div>
      </div>
    </main>
  )
}
