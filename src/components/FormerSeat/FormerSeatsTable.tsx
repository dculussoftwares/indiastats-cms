'use client'
import Link from 'next/link'
import { useDeferredValue, useMemo, useState } from 'react'

export interface FormerSeatRow {
  acNo: number
  name: string
  winnerName: string | null
  party: string | null
  votes: number | null
  color: string
}

export function FormerSeatsTable({ rows, stateSlug, year }: { rows: FormerSeatRow[]; stateSlug: string; year: number }) {
  const [q, setQ] = useState('')
  const deferred = useDeferredValue(q)
  const shown = useMemo(() => {
    const t = deferred.trim().toLowerCase()
    if (!t) return rows
    return rows.filter((r) => r.name.toLowerCase().includes(t) || String(r.acNo) === t || r.winnerName?.toLowerCase().includes(t))
  }, [rows, deferred])

  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search seat, number or winner"
          aria-label="Search seats"
          className="w-full sm:w-80 border border-border rounded px-3 py-2 text-base sm:text-sm"
        />
        <span className="text-xs text-muted-foreground whitespace-nowrap">{shown.length} of {rows.length}</span>
      </div>
      <div className="overflow-x-auto border border-border rounded">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-left">
            <tr>
              <th className="p-2 w-14">No.</th>
              <th className="p-2">Constituency</th>
              <th className="p-2">Winner</th>
              <th className="p-2">Party</th>
              <th className="p-2 text-right">Votes</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((s) => (
              <tr key={s.acNo} className="border-t border-border">
                <td className="p-2 text-muted-foreground">{s.acNo}</td>
                <td className="p-2">
                  <Link className="text-red-700 hover:underline" href={`/${stateSlug}/former-constituencies/${year}/${s.acNo}`}>
                    {s.name}
                  </Link>
                </td>
                <td className="p-2">{s.winnerName ?? '–'}</td>
                <td className="p-2">
                  {s.party ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                      {s.party}
                    </span>
                  ) : '–'}
                </td>
                <td className="p-2 text-right tabular-nums">{s.votes !== null ? s.votes.toLocaleString('en-IN') : '–'}</td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr><td colSpan={5} className="p-4 text-center text-muted-foreground">No seats match.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
