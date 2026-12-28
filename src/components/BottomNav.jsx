const ITEMS = [
  { id: 'foryou', label: 'For you' },
  { id: 'browse', label: 'Browse' },
  { id: 'saved', label: 'Saved' },
]

// Main nav. On a phone it sits at the bottom; on desktop (900px and wider) it
// becomes a small bar at the top, with the wordmark on the left.
// The active item takes the current card's field colour.
export default function BottomNav({ active = 'foryou', accent, onNavigate }) {
  return (
    <nav aria-label="Main" className="h-[60px] shrink-0 bg-ink desk:order-first desk:h-14">
      <div className="mx-auto flex h-full max-w-[1100px] items-center desk:px-5">
        <p
          className="hidden font-display text-xl font-extrabold tracking-tight text-white desk:block"
          aria-hidden="true"
        >
          et al.
        </p>
        <ul className="mx-auto grid h-full w-full max-w-md grid-cols-3 desk:mr-0 desk:flex desk:w-auto desk:max-w-none">
          {ITEMS.map((item) => {
            const isActive = item.id === active
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(item.id)}
                  className="nav-item h-full w-full text-[15px] font-semibold desk:px-4 desk:text-sm"
                  style={{ color: isActive ? accent : 'var(--white)' }}
                >
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
