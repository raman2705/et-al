// Two small dots showing which side of a contested card you're on.
// Decorative: the side itself is announced by where focus goes.
export default function SideDots({ active, color = 'var(--ink)' }) {
  return (
    <span className="flex shrink-0 gap-1.5" aria-hidden="true">
      {[0, 1].map((i) => (
        <span
          key={i}
          className="size-2 rounded-full border-[1.5px]"
          style={{ borderColor: color, background: i === active ? color : 'transparent' }}
        />
      ))}
    </span>
  )
}
