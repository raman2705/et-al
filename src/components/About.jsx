import { useEffect, useRef } from 'react'
import PageHeader from './PageHeader.jsx'

// About: what et al. is, how papers are chosen and checked, and what the badges mean.
export default function About() {
  const headingRef = useRef(null)

  // Arriving from a link: start reading from the top of this page.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-cream">
      <div className="mx-auto max-w-[640px] px-5 pt-6 pb-12">
        <PageHeader title="About" headingRef={headingRef} />

        <Section title="What et al. is">
          <p>
            et al. is a free way to discover real research, one card at a time. Each card is a
            real paper, with a playful headline that leads you down to the original study.
          </p>
          <p>
            The name comes from the phrase on nearly every research paper. It means "and others".
          </p>
        </Section>

        <Section title="How papers are chosen and checked">
          <p>
            Every card is a real, published paper or preprint. Each one was checked by hand
            against its DOI and its source pages before it went in.
          </p>
          <p>
            Accuracy comes before volume, so this first version has 15 papers. More are on the
            way.
          </p>
          <p>
            The papers were researched and the app was built with the help of Claude, an AI
            assistant. Nothing is written by AI while you read: every summary was prepared ahead
            of time.
          </p>
          <p>
            Browse modes like Myth check and Origin stories come from how each paper is tagged by
            hand, not from likes or tracking.
          </p>
          <p>Every card links to the original paper, so you can always read it for yourself.</p>
        </Section>

        <Section title="What the badges mean">
          <dl className="space-y-4">
            <Badge term="Design">
              How the study was done. <b>Lab experiment</b>: tested under controlled conditions.{' '}
              <b>Field experiment</b>: tested out in the real world. <b>Randomised trial</b>:
              people were put into groups at random, a strong way to test cause and effect.{' '}
              <b>Observational</b>: researchers measured what was already happening, which can
              show links but not prove causes. <b>Lab + model</b>: lab work combined with a
              computer or mathematical model.
            </Badge>
            <Badge term="Who">What was studied: humans, animals, plants or a physical system.</Badge>
            <Badge term="Sample">
              How many people, animals or things were studied, as the paper reports it. Shown
              only when we have it.
            </Badge>
            <Badge term="Peer reviewed">Checked by other experts before it was published.</Badge>
            <Badge term="Preprint">
              Shared publicly before peer review. Worth reading, but treat it as early.
            </Badge>
            <Badge term="From the abstract">
              The summary is based on the paper's own short summary, called the abstract.
            </Badge>
            <Badge term="From the full paper">The summary is based on the whole paper.</Badge>
            <Badge term="2 sides">
              Other studies point a different way. Swipe the card to see them.
            </Badge>
            <Badge term="Before you look">Make a guess first, then see what the study found.</Badge>
            <Badge term="Notes">
              Some papers carry a short note in the Investigate tab, for example when experts
              disagree on how to read a result, or when the authors have posted an update.
            </Badge>
          </dl>
        </Section>

        <Section title="Your data">
          <p>
            No account needed. Your picked fields, saved papers and guesses stay in this browser,
            on this device.
          </p>
        </Section>

        <Section title="Credits">
          <p>
            Every finding belongs to the researchers who did the work. et al. only points the
            way: each card names the authors and links to their paper.
          </p>
        </Section>
      </div>
    </main>
  )
}

function Section({ title, children }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-[22px] leading-tight font-bold">{title}</h2>
      <div className="mt-3 space-y-3 font-serif text-lg leading-relaxed">{children}</div>
    </section>
  )
}

function Badge({ term, children }) {
  return (
    <div>
      <dt className="inline-block rounded-full border-2 border-ink px-3 py-0.5 font-sans text-sm font-semibold">
        {term}
      </dt>
      <dd className="mt-1.5">{children}</dd>
    </div>
  )
}
