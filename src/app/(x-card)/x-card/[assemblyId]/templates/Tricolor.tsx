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
// TEMPLATE 15: TRICOLOR (India flag inspired - saffron/white/green)
// ═══════════════════════════════════════════════════════════════
export function Tricolor({ data, stats }: { data: CardData; stats: Stats }) {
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
      style={{
        ...cardBase,
        backgroundColor: '#ffffff',
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
      }}
    >
      {/* Tricolor top stripe */}
      <div style={{ display: 'flex', height: 8 }}>
        <div style={{ flex: 1, backgroundColor: '#f97316' }} />
        <div style={{ flex: 1, backgroundColor: '#ffffff' }} />
        <div style={{ flex: 1, backgroundColor: '#16a34a' }} />
      </div>

      {/* Header */}
      <div style={{ padding: '14px 22px', borderBottom: '1px solid #e5e7eb' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo />
          <Badge isReserved={data.isReserved} />
        </div>
      </div>

      {/* Assembly title with saffron accent */}
      <div style={{ padding: '14px 22px 0' }}>
        <div style={{ borderLeft: '5px solid #f97316', paddingLeft: 14, marginBottom: 16 }}>
          <h2
            style={{ fontSize: 32, fontWeight: 900, color: '#111827', margin: 0, lineHeight: 1.1 }}
          >
            {data.name}
          </h2>
          <p style={{ fontSize: 15, fontWeight: 600, color: '#6b7280', margin: '4px 0 0 0' }}>
            {cleanName(data.districtName)} District, {data.stateName}
          </p>
        </div>
      </div>

      {/* Three section layout */}
      <div style={{ display: 'flex' }}>
        {/* Left section - saffron tinted (parties) */}
        <div style={{ flex: 1, padding: '12px 16px 12px 22px', backgroundColor: '#fff7ed' }}>
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: '#c2410c',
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
                size={56}
                borderColor="#f97316"
                borderWidth={3}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <PartyLogo party={party1.name} size={20} />
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>
                    {party1.name}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: 34, fontWeight: 900, color: '#c2410c' }}>{party1.wins}</span>
            </div>
          )}
          {party1 && party2 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '2px 0' }}>
              <div style={{ flex: 1, height: 1, backgroundColor: '#fed7aa' }} />
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: '#f97316',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: 9, fontWeight: 800, color: '#fff' }}>VS</span>
              </div>
              {winDiff > 0 && (
                <span style={{ fontSize: 12, fontWeight: 800, color: '#c2410c' }}>+{winDiff}</span>
              )}
              <div style={{ flex: 1, height: 1, backgroundColor: '#fed7aa' }} />
            </div>
          )}
          {party2 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
              <LeaderCircle
                party={party2.name}
                stateCode={data.stateCode ?? 'TN'}
                size={56}
                borderColor="#9ca3af"
                borderWidth={3}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <PartyLogo party={party2.name} size={20} />
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#6b7280' }}>
                    {party2.name}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: 34, fontWeight: 900, color: '#9ca3af' }}>{party2.wins}</span>
            </div>
          )}
        </div>

        {/* Middle section - white (blocs) */}
        <div style={{ width: 1, backgroundColor: '#e5e7eb' }} />
        <div style={{ width: 200, padding: '12px 16px', backgroundColor: '#ffffff' }}>
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: '#374151',
              textTransform: 'uppercase',
              letterSpacing: 1.5,
              margin: '0 0 8px 0',
            }}
          >
            Alliance Blocs
          </p>
          <div
            style={{
              backgroundColor: '#fef2f2',
              borderLeft: '4px solid #dc2626',
              padding: '8px 10px',
              borderRadius: '0 8px 8px 0',
              marginBottom: 6,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#991b1b' }}>DMK</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: '#dc2626' }}>{dmkBlocWins}</span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#b91c1c' }}>
              {formatBreakdown(dmkBlocBreakdown)}
            </span>
          </div>
          <div
            style={{
              backgroundColor: '#f0fdf4',
              borderLeft: '4px solid #16a34a',
              padding: '8px 10px',
              borderRadius: '0 8px 8px 0',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#14532d' }}>AIADMK</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: '#16a34a' }}>
                {aiadmkBlocWins}
              </span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#15803d' }}>
              {formatBreakdown(aiadmkBlocBreakdown)}
            </span>
          </div>

          {/* Castes */}
          {data.topCastes.length > 0 && (
            <div style={{ marginTop: 10, paddingTop: 8, borderTop: '1px solid #e5e7eb' }}>
              {data.topCastes.map((c, i) => (
                <div
                  key={i}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}
                >
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: CASTE_COLORS[i],
                    }}
                  />
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#374151', flex: 1 }}>
                    {c.name}
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 800, color: CASTE_COLORS[i] }}>
                    {c.percentage}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Green voter footer */}
      <div
        style={{
          backgroundColor: '#f0fdf4',
          padding: '12px 22px',
          borderTop: '2px solid #16a34a',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: '#14532d',
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          Voters
        </span>
        <span style={{ fontSize: 22, fontWeight: 900, color: '#111827' }}>
          {data.voters ? formatNum(data.voters.total) : 'N/A'}
        </span>
        {voterGrowth !== null && (
          <span
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: voterGrowth > 0 ? '#059669' : '#dc2626',
            }}
          >
            {voterGrowth > 0 ? '+' : ''}
            {voterGrowth.toFixed(1)}%
          </span>
        )}
        {data.voters && (
          <>
            <div style={{ width: 1, height: 18, backgroundColor: '#bbf7d0' }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: '#2563eb' }}>
              {formatNum(data.voters.male)} Male
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#db2777' }}>
              {formatNum(data.voters.female)} Female
            </span>
          </>
        )}
      </div>
    </div>
  )
}
