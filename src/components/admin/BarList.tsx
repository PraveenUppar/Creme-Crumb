type Row = { id: string; label: string; value: number; display: string }

/** Ranked horizontal bars with every value written out. */
export default function BarList({ rows }: { rows: Row[] }) {
  const max = Math.max(...rows.map((r) => r.value), 1)
  return (
    <ul className="space-y-4">
      {rows.map((r) => (
        <li key={r.id}>
          <div className="mb-1.5 flex justify-between gap-3 text-sm">
            <span className="truncate">{r.label}</span>
            <span className="tabular font-semibold">{r.display}</span>
          </div>
          <div className="h-2">
            <span className="block h-full rounded-r-[4px] bg-chart-1 transition-[width] duration-500 ease-soft" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}
