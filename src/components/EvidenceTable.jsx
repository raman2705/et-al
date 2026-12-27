// Label on the left, value on the right, thin lines between rows.
// `tight` squeezes the rows a little on short screens (used by the card).
export default function EvidenceTable({ rows, tight = false, className = '' }) {
  if (rows.length === 0) return null
  const rowPad = tight ? 'py-2 [@media(max-height:699.98px)]:py-1.5' : 'py-2.5'
  return (
    <dl className={`text-sm ${className}`}>
      {rows.map(([label, value]) => (
        <div
          key={label}
          className={`flex justify-between gap-4 border-b border-rule first:border-t ${rowPad}`}
        >
          <dt className="text-muted">{label}</dt>
          <dd className="text-right font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
