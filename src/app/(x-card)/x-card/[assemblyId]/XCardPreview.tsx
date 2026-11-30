'use client'

import { type CardData, cleanName, deriveStats, fontBase } from './card-kit'
import { BoldClassic } from './templates/BoldClassic'
import { RedBanner } from './templates/RedBanner'
import { FullDark } from './templates/FullDark'
import { Newspaper } from './templates/Newspaper'
import { Scoreboard } from './templates/Scoreboard'
import { DashboardGrid } from './templates/DashboardGrid'
import { NeonPulse } from './templates/NeonPulse'
import { Championship } from './templates/Championship'
import { BreakingNews } from './templates/BreakingNews'
import { SteelFrame } from './templates/SteelFrame'
import { Horizon } from './templates/Horizon'
import { Tricolor } from './templates/Tricolor'
import { Analytics } from './templates/Analytics'
import { Comparison } from './templates/Comparison'
import { Spotlight } from './templates/Spotlight'
import { ElectionMap } from './templates/ElectionMap'
import { FightNight } from './templates/FightNight'
import { DidYouKnow } from './templates/DidYouKnow'
import { Verdict } from './templates/Verdict'
import { PowerRanking } from './templates/PowerRanking'
import { Timeline } from './templates/Timeline'

interface Props {
  data: CardData
  selectedTemplate?: string
}

// ─── Preview page ────────────────────────────────────────────
export function XCardPreview({ data, selectedTemplate }: Props) {
  const stats = deriveStats(data)
  const templates = [
    { id: 'card1', name: 'Bold Classic', component: <BoldClassic data={data} stats={stats} /> },
    { id: 'card2', name: 'Red Banner', component: <RedBanner data={data} stats={stats} /> },
    { id: 'card3', name: 'Full Dark', component: <FullDark data={data} stats={stats} /> },
    { id: 'card4', name: 'Newspaper', component: <Newspaper data={data} stats={stats} /> },
    { id: 'card5', name: 'Scoreboard', component: <Scoreboard data={data} stats={stats} /> },
    { id: 'card6', name: 'Dashboard Grid', component: <DashboardGrid data={data} stats={stats} /> },
    { id: 'card7', name: 'Neon Pulse', component: <NeonPulse data={data} stats={stats} /> },
    { id: 'card8', name: 'Championship', component: <Championship data={data} stats={stats} /> },
    { id: 'card9', name: 'Breaking News', component: <BreakingNews data={data} stats={stats} /> },
    { id: 'card10', name: 'Steel Frame', component: <SteelFrame data={data} stats={stats} /> },
    { id: 'card11', name: 'Horizon', component: <Horizon data={data} stats={stats} /> },
    { id: 'card12', name: 'Tricolor', component: <Tricolor data={data} stats={stats} /> },
    { id: 'card13', name: 'Analytics', component: <Analytics data={data} stats={stats} /> },
    { id: 'card14', name: 'Comparison', component: <Comparison data={data} stats={stats} /> },
    { id: 'card15', name: 'Spotlight', component: <Spotlight data={data} stats={stats} /> },
    { id: 'card16', name: 'Election Map', component: <ElectionMap data={data} stats={stats} /> },
    { id: 'card17', name: 'Fight Night', component: <FightNight data={data} stats={stats} /> },
    { id: 'card18', name: 'Did You Know', component: <DidYouKnow data={data} stats={stats} /> },
    { id: 'card19', name: 'Verdict', component: <Verdict data={data} stats={stats} /> },
    { id: 'card20', name: 'Power Ranking', component: <PowerRanking data={data} stats={stats} /> },
    { id: 'card21', name: 'Timeline', component: <Timeline data={data} stats={stats} /> },
  ]

  if (selectedTemplate) {
    const tmpl = templates.find((t) => t.id === selectedTemplate)
    if (tmpl) {
      return (
        <div style={{ padding: 0, display: 'inline-block' }}>
          <div
            data-assembly-meta
            data-name={cleanName(data.name)}
            data-district={cleanName(data.districtName)}
            data-district-id={data.districtId}
            data-assembly-id={data.assemblyId}
            style={{ display: 'none' }}
          />
          {tmpl.component}
        </div>
      )
    }
  }

  return (
    <div style={{ padding: 32, maxWidth: 700, margin: '0 auto' }}>
      <h1
        style={{
          fontSize: 24,
          fontWeight: 800,
          color: '#0f172a',
          marginBottom: 4,
          fontFamily: fontBase,
        }}
      >
        X Card Preview: {data.name}
      </h1>
      <p style={{ fontSize: 14, color: '#64748b', marginBottom: 24, fontFamily: fontBase }}>
        {data.assemblyId} &middot; {data.districtName} &middot;{' '}
        {data.isReserved ? 'Reserved' : 'General'}
      </p>

      {templates.map((tmpl) => (
        <div key={tmpl.id} style={{ marginBottom: 32 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 8,
              fontFamily: fontBase,
            }}
          >
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>{tmpl.name}</h2>
            <span style={{ fontSize: 12, color: '#94a3b8' }}>?template={tmpl.id}</span>
          </div>
          {tmpl.component}
        </div>
      ))}
    </div>
  )
}
