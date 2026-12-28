const ITEMS = [
  { id: 'foryou', label: 'For you' },
  { id: 'browse', label: 'Browse' },
  { id: 'saved', label: 'Saved' },
]

// Bottom nav. The active item takes the current card's field colour.
export default function BottomNav({ active = 'foryou', accent, onNavigate }) {
  return (
    <nav aria-label="Main" className="h-[60px] shrink-0 bg-ink">
      <ul className="mx-auto grid h-full max-w-md grid-cols-3">
        {ITEMS.map((item) => {
          const isActive = item.id === active
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                className="nav-item h-full w-full text-[15px] font-semibold"
                style={{ color: isActive ? accent : 'var(--white)' }}
              >
                {item.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
