import {
  CardData,
  Stats,
  cardBase,
  Logo,
  cleanName,
  Badge,
  LeaderCircle,
  PartyLogo,
  formatBreakdown,
  SemiCircleGauge,
  CASTE_COLORS,
  formatNum,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 6: DASHBOARD GRID (2x2 modular cards)
// ═══════════════════════════════════════════════════════════════
export function DashboardGrid({ data, stats }: { data: CardData; stats: Stats }) {
  const {
    party1,
    party2,
    winDiff,
    dmkBlocWins,
    aiadmkBlocWins,
    dmkBlocBreakdown,
    aiadmkBlocBreakdown,
    voterGrowth,
  } = stats

  return (
    <div
      data-card
      style={{ ...cardBase, backgroundColor: '#f1f5f9', borderRadius: 12, overflow: 'hidden' }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: '#ffffff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 16px',
          borderBottom: '3px solid #dc2626',
        }}
      >
        <Logo />
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#111827', lineHeight: 1.1 }}>
            {data.name}
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#6b7280' }}>
            {cleanName(data.districtName)} District, {data.stateName}
          </div>
        </div>
        <Badge isReserved={data.isReserved} />
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: 10 }}>
        {/* Top-left: Party Battle */}
        <div style={{ backgroundColor: '#111827', borderRadius: 12, padding: 14 }}>
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: '#64748b',
              textTransform: 'uppercase',
              letterSpacing: 1.5,
              margin: '0 0 10px 0',
            }}
          >
            {`Most Winning (${stats.historyYearRange})`}
          </p>
          {party1 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <LeaderCircle
                party={party1.name}
                stateCode={data.stateCode ?? 'TN'}
                size={50}
                borderColor="#ef4444"
                borderWidth={3}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <PartyLogo party={party1.name} size={20} />
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#ffffff' }}>
                    {party1.name}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: 34, fontWeight: 900, color: '#ef4444' }}>{party1.wins}</span>
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '4px 0' }}>
            <div style={{ flex: 1, height: 1, backgroundColor: '#374151' }} />
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: '#374151',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid #4b5563',
              }}
            >
              <span style={{ fontSize: 9, fontWeight: 800, color: '#e2e8f0' }}>VS</span>
            </div>
            {winDiff > 0 && (
              <span style={{ fontSize: 12, fontWeight: 800, color: '#ef4444' }}>+{winDiff}</span>
            )}
            <div style={{ flex: 1, height: 1, backgroundColor: '#374151' }} />
          </div>
          {party2 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
              <LeaderCircle
                party={party2.name}
                stateCode={data.stateCode ?? 'TN'}
                size={50}
                borderColor="#64748b"
                borderWidth={3}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <PartyLogo party={party2.name} size={20} />
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#94a3b8' }}>
                    {party2.name}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: 34, fontWeight: 900, color: '#94a3b8' }}>{party2.wins}</span>
            </div>
          )}
        </div>

        {/* Top-right: Bloc Performance */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 12,
            padding: 14,
            border: '1px solid #e2e8f0',
          }}
        >
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: '#64748b',
              textTransform: 'uppercase',
              letterSpacing: 1.5,
              margin: '0 0 10px 0',
            }}
          >
            Alliance Performance
          </p>
          <div
            style={{
              backgroundColor: '#fef2f2',
              borderLeft: '4px solid #dc2626',
              padding: '10px 12px',
              borderRadius: '0 10px 10px 0',
              marginBottom: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: '#991b1b' }}>DMK Bloc</span>
              <span style={{ fontSize: 28, fontWeight: 900, color: '#dc2626' }}>{dmkBlocWins}</span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: '#b91c1c',
                display: 'block',
                marginTop: 2,
              }}
            >
              {formatBreakdown(dmkBlocBreakdown)}
            </span>
          </div>
          <div
            style={{
              backgroundColor: '#f0fdf4',
              borderLeft: '4px solid #16a34a',
              padding: '10px 12px',
              borderRadius: '0 10px 10px 0',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: '#14532d' }}>AIADMK Bloc</span>
              <span style={{ fontSize: 28, fontWeight: 900, color: '#16a34a' }}>
                {aiadmkBlocWins}
              </span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: '#15803d',
                display: 'block',
                marginTop: 2,
              }}
            >
              {formatBreakdown(aiadmkBlocBreakdown)}
            </span>
          </div>
        </div>

        {/* Bottom-left: Demographics with gauges */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 12,
            padding: 14,
            border: '1px solid #e2e8f0',
          }}
        >
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: '#64748b',
              textTransform: 'uppercase',
              letterSpacing: 1.5,
              margin: '0 0 8px 0',
            }}
          >
            Key Demographics (Est.)
          </p>
          {data.topCastes.length > 0 ? (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
              {data.topCastes.map((c, i) => (
                <SemiCircleGauge
                  key={i}
                  value={c.percentage}
                  max={50}
                  color={CASTE_COLORS[i]}
                  label={c.name}
                  size={88}
                />
              ))}
            </div>
          ) : (
            <span style={{ fontSize: 13, color: '#94a3b8' }}>No data available</span>
          )}
        </div>

        {/* Bottom-right: Voter Stats */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 12,
            padding: 14,
            border: '1px solid #e2e8f0',
          }}
        >
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: '#64748b',
              textTransform: 'uppercase',
              letterSpacing: 1.5,
              margin: '0 0 8px 0',
            }}
          >
            Voter Statistics
          </p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 8 }}>
            <span style={{ fontSize: 28, fontWeight: 900, color: '#111827' }}>
              {data.voters ? formatNum(data.voters.total) : 'N/A'}
            </span>
            {voterGrowth !== null && (
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: 6,
                  backgroundColor: voterGrowth > 0 ? '#d1fae5' : '#fee2e2',
                  color: voterGrowth > 0 ? '#059669' : '#dc2626',
                }}
              >
                {voterGrowth > 0 ? '+' : ''}
                {voterGrowth.toFixed(1)}%
              </span>
            )}
          </div>
          {data.voters && (
            <>
              <div
                style={{
                  display: 'flex',
                  height: 10,
                  borderRadius: 5,
                  overflow: 'hidden',
                  marginBottom: 8,
                  border: '1px solid #e5e7eb',
                }}
              >
                <div
                  style={{
                    width: `${data.voters.total ? (data.voters.male / data.voters.total) * 100 : 0}%`,
                    backgroundColor: '#2563eb',
                  }}
                />
                <div
                  style={{
                    width: `${data.voters.total ? (data.voters.female / data.voters.total) * 100 : 0}%`,
                    backgroundColor: '#db2777',
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: '#2563eb',
                      display: 'inline-block',
                      marginRight: 6,
                      verticalAlign: 'middle',
                    }}
                  />
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#2563eb' }}>
                    {formatNum(data.voters.male)}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#64748b', marginLeft: 4 }}>
                    Male
                  </span>
                </div>
                <div>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: '#db2777',
                      display: 'inline-block',
                      marginRight: 6,
                      verticalAlign: 'middle',
                    }}
                  />
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#db2777' }}>
                    {formatNum(data.voters.female)}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#64748b', marginLeft: 4 }}>
                    Female
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
