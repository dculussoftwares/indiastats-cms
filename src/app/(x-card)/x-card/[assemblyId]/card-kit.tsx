/* eslint-disable @next/next/no-img-element */
import { getStateByCode } from '@/config/states'
import React from 'react'
import { identifyBloc } from '@/utilities/blocs'

// ─── Types ───────────────────────────────────────────────────
export interface ElectionResult {
  year: number
  winner: string
  winnerParty: string
  winnerVotes: number
  runnerUp: string
  runnerUpParty: string
  runnerUpVotes: number
  margin: number
  totalVoters: number
  votesPolled: number
  turnout: number
  candidates: { name: string; party: string; votes: number }[]
}
export interface CardData {
  assemblyId: string
  stateCode?: string
  historyStartYear: number
  stateName: string
  name: string
  districtName: string
  districtId: string
  isReserved: boolean
  voters: { male: number; female: number; total: number } | null
  lastElectionVoters: { total: number } | null
  electionHistory: ElectionResult[]
  topCastes: { name: string; percentage: number }[]
  allianceData: Record<number, { allianceName: string; parties: { partyName: string }[] }[]>
}
// ─── Helpers ─────────────────────────────────────────────────
export const getLeaderImage = (partyName: string, stateCode: string): string | null => {
  const config = getStateByCode(stateCode)
  if (!config) return null
  return config.leaderImages[partyName] ?? config.leaderImages[partyName.toUpperCase()] ?? null
}
export const formatNum = (n: number) => {
  if (n >= 100000) return (n / 100000).toFixed(1) + 'L'
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K'
  return n.toLocaleString('en-IN')
}
export const formatBreakdown = (breakdown: Record<string, number>) => {
  return Object.entries(breakdown)
    .sort(([, a], [, b]) => b - a)
    .map(([party, wins]) => `${party}(${wins})`)
    .join(', ')
}
export const cleanName = (name: string) => {
  const parts = name.split(' / ')
  return parts.length > 1 ? parts[1].trim() : name.trim()
}
export const CASTE_COLORS = ['#dc2626', '#f59e0b', '#2563eb']
// ─── SVG Chart Components (Puppeteer-compatible) ─────────────
export const DonutChart = ({
  segments,
  size = 100,
  strokeWidth = 14,
  centerLabel,
  centerSub,
  dark = false,
}: {
  segments: { value: number; color: string; label?: string }[]
  size?: number
  strokeWidth?: number
  centerLabel?: string
  centerSub?: string
  dark?: boolean
}) => {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1
  let offset = 0

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={dark ? '#1e293b' : '#f1f5f9'}
        strokeWidth={strokeWidth}
      />
      {segments.map((seg, i) => {
        const pct = seg.value / total
        const dash = pct * circumference
        const gap = circumference - dash
        const rot = (offset / total) * 360 - 90
        offset += seg.value
        return (
          <circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${dash} ${gap}`}
            transform={`rotate(${rot} ${size / 2} ${size / 2})`}
            strokeLinecap="round"
          />
        )
      })}
      {centerLabel && (
        <>
          <text
            x={size / 2}
            y={size / 2 - 4}
            textAnchor="middle"
            fill={dark ? '#f8fafc' : '#111827'}
            fontSize={size * 0.22}
            fontWeight="900"
            fontFamily={fontBase}
          >
            {centerLabel}
          </text>
          {centerSub && (
            <text
              x={size / 2}
              y={size / 2 + 14}
              textAnchor="middle"
              fill={dark ? '#64748b' : '#94a3b8'}
              fontSize={size * 0.11}
              fontWeight="600"
              fontFamily={fontBase}
            >
              {centerSub}
            </text>
          )}
        </>
      )}
    </svg>
  )
}
export const SemiCircleGauge = ({
  value,
  max,
  color,
  label,
  size = 100,
  dark = false,
}: {
  value: number
  max: number
  color: string
  label: string
  size?: number
  dark?: boolean
}) => {
  const radius = (size - 12) / 2
  const halfCirc = Math.PI * radius
  const pct = Math.min(value / (max || 1), 1)

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width={size} height={size / 2 + 8} viewBox={`0 0 ${size} ${size / 2 + 8}`}>
        <path
          d={`M 6,${size / 2 + 2} A ${radius},${radius} 0 0 1 ${size - 6},${size / 2 + 2}`}
          fill="none"
          stroke={dark ? '#1e293b' : '#e2e8f0'}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d={`M 6,${size / 2 + 2} A ${radius},${radius} 0 0 1 ${size - 6},${size / 2 + 2}`}
          fill="none"
          stroke={color}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={`${pct * halfCirc} ${halfCirc}`}
        />
        <text
          x={size / 2}
          y={size / 2 - 2}
          textAnchor="middle"
          fill={dark ? '#f8fafc' : '#111827'}
          fontSize={size * 0.22}
          fontWeight="900"
          fontFamily={fontBase}
        >
          {value}%
        </text>
      </svg>
      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: dark ? '#94a3b8' : '#64748b',
          marginTop: -4,
        }}
      >
        {label}
      </div>
    </div>
  )
}
export function deriveStats(data: CardData) {
  const elections = data.electionHistory
    .filter((e) => e.year >= data.historyStartYear)
    .sort((a, b) => a.year - b.year)
  const partyWins: Record<string, number> = {}
  let dmkBlocWins = 0
  let aiadmkBlocWins = 0
  const dmkBlocBreakdown: Record<string, number> = {}
  const aiadmkBlocBreakdown: Record<string, number> = {}

  elections.forEach((e) => {
    partyWins[e.winnerParty] = (partyWins[e.winnerParty] || 0) + 1
    const bloc = identifyBloc(e.winnerParty, e.year, data.stateCode || 'TN', data.allianceData)
    if (bloc === 'dmk') {
      dmkBlocWins++
      dmkBlocBreakdown[e.winnerParty] = (dmkBlocBreakdown[e.winnerParty] || 0) + 1
    }
    if (bloc === 'aiadmk') {
      aiadmkBlocWins++
      aiadmkBlocBreakdown[e.winnerParty] = (aiadmkBlocBreakdown[e.winnerParty] || 0) + 1
    }
  })

  const sortedParties = Object.entries(partyWins).sort((a, b) => b[1] - a[1])
  const party1 = sortedParties[0] ? { name: sortedParties[0][0], wins: sortedParties[0][1] } : null
  const party2 = sortedParties[1] ? { name: sortedParties[1][0], wins: sortedParties[1][1] } : null

  const voterGrowth =
    data.voters?.total && data.lastElectionVoters?.total
      ? ((data.voters.total - data.lastElectionVoters.total) / data.lastElectionVoters.total) * 100
      : null

  const winDiff = party1 && party2 ? party1.wins - party2.wins : 0

  const lastYear = elections.at(-1)?.year ?? data.historyStartYear
  const historyYearRange = `${data.historyStartYear}-${lastYear}`

  return {
    elections,
    partyWins,
    party1,
    party2,
    winDiff,
    dmkBlocWins,
    aiadmkBlocWins,
    dmkBlocBreakdown,
    aiadmkBlocBreakdown,
    voterGrowth,
    historyYearRange,
  }
}
export type Stats = ReturnType<typeof deriveStats>
export const MiniBarChart = ({
  bars,
  height = 80,
  dark = false,
}: {
  bars: { label: string; value: number; color: string }[]
  height?: number
  dark?: boolean
}) => {
  const maxVal = Math.max(...bars.map((b) => b.value), 1)
  const barWidth = Math.min(40, Math.floor(200 / bars.length) - 8)

  return (
    <div
      style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 6, height }}
    >
      {bars.map((b, i) => (
        <div
          key={i}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}
        >
          <span style={{ fontSize: 12, fontWeight: 800, color: b.color }}>{b.value}</span>
          <div
            style={{
              width: barWidth,
              height: Math.max((b.value / maxVal) * (height - 30), 4),
              backgroundColor: b.color,
              borderRadius: '4px 4px 0 0',
            }}
          />
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: dark ? '#94a3b8' : '#64748b',
              maxWidth: barWidth + 10,
              textAlign: 'center',
              lineHeight: 1.1,
            }}
          >
            {b.label}
          </span>
        </div>
      ))}
    </div>
  )
}
// ─── Shared sub-components ───────────────────────────────────

export const fontBase =
  'var(--font-geist-sans), "Geist Sans", "Geist", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
export const cardBase: React.CSSProperties = {
  width: 600,
  minWidth: 600,
  overflow: 'hidden',
  fontFamily: fontBase,
}
export const Logo = ({ light = false }: { light?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2 }}>
      <div
        style={{
          width: 6,
          height: 10,
          backgroundColor: light ? '#fca5a5' : '#dc2626',
          borderRadius: 1,
        }}
      />
      <div
        style={{
          width: 6,
          height: 16,
          backgroundColor: light ? '#fca5a5' : '#dc2626',
          borderRadius: 1,
        }}
      />
      <div
        style={{
          width: 6,
          height: 22,
          backgroundColor: light ? '#fca5a5' : '#dc2626',
          borderRadius: 1,
        }}
      />
    </div>
    <span
      style={{
        fontSize: 20,
        fontWeight: 800,
        color: light ? '#ffffff' : '#111827',
        marginLeft: 4,
        lineHeight: 1,
      }}
    >
      IndiaStats
    </span>
    <span
      style={{ fontSize: 20, fontWeight: 400, color: light ? '#cbd5e1' : '#6b7280', lineHeight: 1 }}
    >
      .org
    </span>
  </div>
)
export const Badge = ({
  isReserved,
  variant = 'light',
}: {
  isReserved: boolean
  variant?: 'light' | 'dark' | 'red'
}) => (
  <div
    style={{
      backgroundColor: isReserved
        ? '#dc2626'
        : variant === 'dark'
          ? '#374151'
          : variant === 'red'
            ? '#fef2f2'
            : '#f3f4f6',
      color: isReserved
        ? '#fff'
        : variant === 'dark'
          ? '#e5e7eb'
          : variant === 'red'
            ? '#991b1b'
            : '#374151',
      padding: '5px 12px',
      borderRadius: 6,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 1,
    }}
  >
    {isReserved ? 'RESERVED (SC/ST)' : 'GENERAL'}
  </div>
)
/* eslint-disable @next/next/no-img-element */
export const LeaderCircle = ({
  party,
  stateCode = 'TN',
  size = 80,
  borderColor = '#ef4444',
  borderWidth = 3,
}: {
  party: string
  stateCode?: string
  size?: number
  borderColor?: string
  borderWidth?: number
}) => {
  const leader = getLeaderImage(party, stateCode)
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        border: `${borderWidth}px solid ${borderColor}`,
        backgroundColor: '#374151',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      {leader ? (
        <img src={leader} alt="" style={{ width: size, height: size, objectFit: 'cover' }} />
      ) : (
        <span style={{ fontSize: size * 0.4, fontWeight: 800, color: borderColor }}>
          {party.charAt(0)}
        </span>
      )}
    </div>
  )
}
export const PartyLogo = ({ party, size = 28 }: { party: string; size?: number }) => (
  <img
    src={`/images/${party}.png`}
    alt=""
    style={{ width: size, height: size * 0.75, objectFit: 'contain' }}
    onError={(e) => {
      ;(e.target as HTMLImageElement).style.display = 'none'
    }}
  />
)
// ─── Bloc Pills (reusable) ──────────────────────────────────
export const BlocSection = ({
  dmkWins,
  aiadmkWins,
  dmkBreakdown,
  aiadmkBreakdown,
  variant = 'dark',
}: {
  dmkWins: number
  aiadmkWins: number
  dmkBreakdown: Record<string, number>
  aiadmkBreakdown: Record<string, number>
  variant?: 'dark' | 'light' | 'colored'
}) => {
  const isDark = variant === 'dark'
  return (
    <div style={{ display: 'flex', gap: 10 }}>
      <div
        style={{
          flex: 1,
          padding: '10px 14px',
          borderRadius: 10,
          backgroundColor: isDark ? '#450a0a' : variant === 'colored' ? '#fef2f2' : '#fff',
          border: isDark ? '1px solid #7f1d1d' : '2px solid #fca5a5',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 4,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#ef4444' }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: isDark ? '#fca5a5' : '#991b1b' }}>
              DMK Bloc
            </span>
          </div>
          <span style={{ fontSize: 24, fontWeight: 800, color: isDark ? '#ef4444' : '#dc2626' }}>
            {dmkWins}
          </span>
        </div>
        <span
          style={{
            fontSize: 12,
            fontWeight: 500,
            color: isDark ? '#fca5a5' : '#6b7280',
            lineHeight: 1.4,
            display: 'block',
          }}
        >
          {formatBreakdown(dmkBreakdown)}
        </span>
      </div>
      <div
        style={{
          flex: 1,
          padding: '10px 14px',
          borderRadius: 10,
          backgroundColor: isDark ? '#052e16' : variant === 'colored' ? '#f0fdf4' : '#fff',
          border: isDark ? '1px solid #14532d' : '2px solid #86efac',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 4,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#22c55e' }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: isDark ? '#86efac' : '#14532d' }}>
              AIADMK Bloc
            </span>
          </div>
          <span style={{ fontSize: 24, fontWeight: 800, color: isDark ? '#22c55e' : '#16a34a' }}>
            {aiadmkWins}
          </span>
        </div>
        <span
          style={{
            fontSize: 12,
            fontWeight: 500,
            color: isDark ? '#86efac' : '#6b7280',
            lineHeight: 1.4,
            display: 'block',
          }}
        >
          {formatBreakdown(aiadmkBreakdown)}
        </span>
      </div>
    </div>
  )
}
// ─── Caste Section (reusable) ───────────────────────────────
export const CasteSection = ({
  castes,
  variant = 'dark',
}: {
  castes: { name: string; percentage: number }[]
  variant?: 'dark' | 'light'
}) => {
  if (castes.length === 0) return null
  const isDark = variant === 'dark'
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 24 }}>
        {castes.map((c, i) => (
          <div
            key={i}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}
          >
            <div
              style={{
                width: 32,
                height: 5,
                borderRadius: 3,
                backgroundColor: CASTE_COLORS[i],
                marginBottom: 8,
              }}
            />
            <span
              style={{
                fontSize: 28,
                fontWeight: 800,
                color: isDark ? '#ffffff' : '#111827',
                lineHeight: 1,
              }}
            >
              {c.percentage}%
            </span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: isDark ? '#d1d5db' : '#4b5563',
                marginTop: 4,
                textAlign: 'center',
                lineHeight: 1.3,
              }}
            >
              {c.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
// ─── Voter Stats (reusable) ─────────────────────────────────
export const VoterStats = ({
  voters,
  voterGrowth,
  variant = 'light',
}: {
  voters: { male: number; female: number; total: number } | null
  voterGrowth: number | null
  variant?: 'light' | 'dark' | 'inline'
}) => {
  if (!voters) return null
  if (variant === 'inline') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#94a3b8',
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            Voters
          </span>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#f8fafc' }}>
            {formatNum(voters.total)}
          </span>
          {voterGrowth !== null && (
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: voterGrowth > 0 ? '#4ade80' : '#f87171',
              }}
            >
              {voterGrowth > 0 ? '+' : ''}
              {voterGrowth.toFixed(1)}%
            </span>
          )}
        </div>
        <div style={{ width: 1, height: 20, backgroundColor: '#334155' }} />
        <span style={{ fontSize: 14, fontWeight: 600, color: '#60a5fa' }}>
          {formatNum(voters.male)} Male
        </span>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#f472b6' }}>
          {formatNum(voters.female)} Female
        </span>
      </div>
    )
  }
  const isDark = variant === 'dark'
  return (
    <div style={{ display: 'flex', gap: 10 }}>
      <div
        style={{
          flex: 1,
          backgroundColor: isDark ? '#1e293b' : '#f9fafb',
          borderRadius: 10,
          padding: '10px 14px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: isDark ? '#94a3b8' : '#6b7280',
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}
          >
            Total Voters
          </span>
          {voterGrowth !== null && (
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                padding: '3px 8px',
                borderRadius: 6,
                backgroundColor:
                  voterGrowth > 0
                    ? isDark
                      ? '#052e16'
                      : '#d1fae5'
                    : isDark
                      ? '#450a0a'
                      : '#fee2e2',
                color:
                  voterGrowth > 0
                    ? isDark
                      ? '#4ade80'
                      : '#059669'
                    : isDark
                      ? '#f87171'
                      : '#dc2626',
              }}
            >
              {voterGrowth > 0 ? '+' : ''}
              {voterGrowth.toFixed(1)}%
            </span>
          )}
        </div>
        <span
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: isDark ? '#f8fafc' : '#111827',
            display: 'block',
            marginTop: 2,
          }}
        >
          {formatNum(voters.total)}
        </span>
      </div>
      <div
        style={{
          backgroundColor: isDark ? '#1e293b' : '#fee2e2',
          borderRadius: 10,
          padding: '10px 14px',
          minWidth: 90,
        }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: isDark ? '#60a5fa' : '#dc2626',
            textTransform: 'uppercase',
            letterSpacing: 0.5,
            display: 'block',
          }}
        >
          Male
        </span>
        <span
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: isDark ? '#93c5fd' : '#dc2626',
            display: 'block',
            marginTop: 2,
          }}
        >
          {formatNum(voters.male)}
        </span>
      </div>
      <div
        style={{
          backgroundColor: isDark ? '#1e293b' : '#fce7f3',
          borderRadius: 10,
          padding: '10px 14px',
          minWidth: 90,
        }}
      >
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: isDark ? '#f472b6' : '#db2777',
            textTransform: 'uppercase',
            letterSpacing: 0.5,
            display: 'block',
          }}
        >
          Female
        </span>
        <span
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: isDark ? '#f9a8d4' : '#db2777',
            display: 'block',
            marginTop: 2,
          }}
        >
          {formatNum(voters.female)}
        </span>
      </div>
    </div>
  )
}
