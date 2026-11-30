import { getPartyColor } from '@/lib/partyColors'
import { PartyLogo } from '@/components/PartyLogo'
import { ExternalLink } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

// Historical constituencies (pre-2012, before the last delimitation) have no current assembly
// to link to — electionAnalysis.ts falls back to assemblySlug === assemblyId in that case. Render
// plain text instead of a dead link for those.
export function AssemblyLink({
  stateSlug,
  districtSlug,
  assemblySlug,
  assemblyId,
  className,
  children,
}: {
  stateSlug: string
  districtSlug: string
  assemblySlug: string
  assemblyId: string
  className?: string
  children: React.ReactNode
}) {
  if (assemblySlug === assemblyId) {
    return <span className={className}>{children}</span>
  }
  return (
    <Link href={`/${stateSlug}/assembly/${districtSlug}/${assemblySlug}`} className={className}>
      {children}
      <ExternalLink className="h-2.5 w-2.5 opacity-40 ml-0.5 flex-shrink-0" />
    </Link>
  )
}
export function PartyChip({ party }: { party: string }) {
  const color = getPartyColor(party)
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-white text-[10px] font-bold"
      style={{ backgroundColor: color }}
    >
      <PartyLogo party={party} size={14} />
      {party}
    </span>
  )
}
export function fmtM(v: number): string {
  if (v >= 1e7) return (v / 1e7).toFixed(2) + ' Cr'
  if (v >= 1e5) return (v / 1e5).toFixed(1) + 'L'
  return v.toLocaleString()
}
// ── Lost Deposits Card ────────────────────────────────────────────────────────
// Gauge colour: green → yellow → orange → red based on % who lost deposit

export function gaugeColor(pct: number): string {
  if (pct >= 80) return '#dc2626'
  if (pct >= 55) return '#f97316'
  if (pct >= 30) return '#eab308'
  return '#22c55e'
}
