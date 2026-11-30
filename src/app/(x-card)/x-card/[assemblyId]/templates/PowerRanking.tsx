import {
  CardData,
  Stats,
  cardBase,
  Logo,
  Badge,
  cleanName,
  LeaderCircle,
  PartyLogo,
  formatBreakdown,
  CASTE_COLORS,
  formatNum,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 24: POWER RANKING (Tier list / ranking card)
// ═══════════════════════════════════════════════════════════════
export function PowerRanking({ data, stats }: { data: CardData; stats: Stats }) {
  const {
    partyWins,
    dmkBlocWins,
    aiadmkBlocWins,
    dmkBlocBreakdown,
    aiadmkBlocBreakdown,
    voterGrowth,
    elections,
  } = stats
  const sortedParties = Object.entries(partyWins).sort(([, a], [, b]) => b - a)
  const maxWins = sortedParties[0]?.[1] || 1
  const totalElections = elections.length

  return (
    <div
      data-card
      style={{ ...cardBase, backgroundColor: '#111827', borderRadius: 12, overflow: 'hidden' }}
    >
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(90deg, #dc2626, #991b1b)',
          padding: '12px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Logo light />
        <Badge isReserved={data.isReserved} variant="dark" />
      </div>

      <div style={{ padding: '14px 20px' }}>
        <h2
          style={{
            fontSize: 28,
            fontWeight: 900,
            color: '#f8fafc',
            margin: '0 0 2px 0',
            lineHeight: 1,
          }}
        >
          {data.name}
        </h2>
        <p style={{ fontSize: 13, fontWeight: 600, color: '#475569', margin: '0 0 14px 0' }}>
          {cleanName(data.districtName)} District, {data.stateName}
        </p>

        <p
          style={{
            fontSize: 13,
            fontWeight: 800,
            color: '#dc2626',
            textTransform: 'uppercase',
            letterSpacing: 3,
            margin: '0 0 10px 0',
          }}
        >
          {`POWER RANKINGS (${stats.historyYearRange})`}
        </p>

        {/* Ranking rows */}
        {sortedParties.slice(0, 5).map(([party, wins], i) => {
          const pct = (wins / totalElections) * 100
          const medal = i === 0 ? '#f59e0b' : i === 1 ? '#94a3b8' : i === 2 ? '#b45309' : '#475569'
          return (
            <div
              key={party}
              style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}
            >
              {/* Rank */}
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: medal,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 900, color: i < 3 ? '#000' : '#fff' }}>
                  #{i + 1}
                </span>
              </div>
              {/* Leader */}
              <LeaderCircle
                party={party}
                stateCode={data.stateCode ?? 'TN'}
                size={38}
                borderColor={i === 0 ? '#f59e0b' : '#475569'}
                borderWidth={2}
              />
              {/* Party info */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <PartyLogo party={party} size={18} />
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: i === 0 ? '#f59e0b' : '#e2e8f0',
                    }}
                  >
                    {party}
                  </span>
                </div>
                {/* Win bar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 8,
                      backgroundColor: '#1e293b',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: 8,
                        width: `${(wins / maxWins) * 100}%`,
                        backgroundColor: i === 0 ? '#f59e0b' : i === 1 ? '#94a3b8' : '#475569',
                        borderRadius: 4,
                        minWidth: 8,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#64748b' }}>
                    {pct.toFixed(0)}%
                  </span>
                </div>
              </div>
              {/* Win count */}
              <span
                style={{ fontSize: 28, fontWeight: 900, color: i === 0 ? '#f59e0b' : '#94a3b8' }}
              >
                {wins}
              </span>
            </div>
          )
        })}

        {/* Bloc row */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            marginTop: 14,
            paddingTop: 12,
            borderTop: '1px solid #1e293b',
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: '#1e293b',
              borderRadius: 8,
              padding: '8px 12px',
              borderLeft: '3px solid #dc2626',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#fca5a5' }}>DMK Bloc</span>
              <span style={{ fontSize: 20, fontWeight: 900, color: '#ef4444' }}>{dmkBlocWins}</span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 500, color: '#64748b' }}>
              {formatBreakdown(dmkBlocBreakdown)}
            </span>
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: '#1e293b',
              borderRadius: 8,
              padding: '8px 12px',
              borderLeft: '3px solid #22c55e',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#86efac' }}>AIADMK Bloc</span>
              <span style={{ fontSize: 20, fontWeight: 900, color: '#22c55e' }}>
                {aiadmkBlocWins}
              </span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 500, color: '#64748b' }}>
              {formatBreakdown(aiadmkBlocBreakdown)}
            </span>
          </div>
        </div>

        {/* Demographics + voters */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 12,
            paddingTop: 12,
            borderTop: '1px solid #1e293b',
          }}
        >
          <div style={{ display: 'flex', gap: 14 }}>
            {data.topCastes.map((c, i) => (
              <span key={i} style={{ fontSize: 14, fontWeight: 700, color: '#94a3b8' }}>
                <span style={{ color: CASTE_COLORS[i], fontWeight: 900, fontSize: 18 }}>
                  {c.percentage}%
                </span>{' '}
                {c.name}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 18, fontWeight: 900, color: '#f8fafc' }}>
              {data.voters ? formatNum(data.voters.total) : 'N/A'}
            </span>
            {voterGrowth !== null && (
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: voterGrowth > 0 ? '#4ade80' : '#f87171',
                }}
              >
                {voterGrowth > 0 ? '+' : ''}
                {voterGrowth.toFixed(1)}%
              </span>
            )}
            {data.voters && (
              <>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#60a5fa' }}>
                  {formatNum(data.voters.male)}M
                </span>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#f472b6' }}>
                  {formatNum(data.voters.female)}F
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
