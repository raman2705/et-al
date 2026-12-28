// Heading row for Browse and Saved: the page name, with the wordmark small on the right.
export default function PageHeader({ title, headingRef }) {
  return (
    <header className="flex items-baseline justify-between gap-4">
      <h1 ref={headingRef} tabIndex={-1} className="font-display text-[36px] leading-none font-extrabold tracking-tight">
        {title}
      </h1>
      {/* On desktop the wordmark is in the top bar instead. */}
      <p
        className="font-display text-lg font-extrabold tracking-tight desk:hidden"
        aria-hidden="true"
      >
        et al.
      </p>
    </header>
  )
}
