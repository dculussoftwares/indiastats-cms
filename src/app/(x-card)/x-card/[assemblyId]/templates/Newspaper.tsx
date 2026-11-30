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
  formatNum,
  CASTE_COLORS,
} from '../card-kit'

// ═══════════════════════════════════════════════════════════════
// TEMPLATE 4: NEWSPAPER (Clean editorial, two-column)
// ═══════════════════════════════════════════════════════════════
export function Newspaper({ data, stats }: { data: CardData; stats: Stats }) {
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
        borderRadius: 0,
        border: '2px solid #111827',
      }}
    >
      {/* Masthead */}
      <div
        style={{
          borderBottom: '4px solid #111827',
          padding: '12px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Logo />
        <Badge isReserved={data.isReserved} variant="red" />
      </div>

      {/* Headline */}
      <div style={{ padding: '14px 20px 10px', borderBottom: '2px solid #111827' }}>
        <h2
          style={{
            fontSize: 36,
            fontWeight: 900,
            color: '#111827',
            margin: 0,
            lineHeight: 1,
            textTransform: 'uppercase',
            letterSpacing: -0.5,
          }}
        >
          {data.name}
        </h2>
        <p style={{ fontSize: 16, fontWeight: 600, color: '#dc2626', margin: '4px 0 0 0' }}>
          {cleanName(data.districtName)} District, {data.stateName}
        </p>
      </div>

      {/* Two column layout */}
      <div style={{ display: 'flex' }}>
        {/* Left column */}
        <div style={{ flex: 1, padding: '14px 16px 14px 20px', borderRight: '1px solid #d1d5db' }}>
          <p
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: '#111827',
              textTransform: 'uppercase',
              letterSpacing: 2,
              margin: '0 0 12px 0',
              borderBottom: '2px solid #dc2626',
              paddingBottom: 4,
              display: 'inline-block',
            }}
          >
            {`Most Winning (${stats.historyYearRange})`}
          </p>

          {party1 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <LeaderCircle
                party={party1.name}
                stateCode={data.stateCode ?? 'TN'}
                size={60}
                borderColor="#dc2626"
                borderWidth={3}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <PartyLogo party={party1.name} size={22} />
                  <span style={{ fontSize: 16, fontWeight: 800, color: '#111827' }}>
                    {party1.name}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: 36, fontWeight: 900, color: '#dc2626' }}>{party1.wins}</span>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
            <div style={{ flex: 1, height: 1, backgroundColor: '#d1d5db' }} />
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: '#111827',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 10, fontWeight: 800, color: '#fff' }}>VS</span>
            </div>
            {winDiff > 0 && (
              <span style={{ fontSize: 12, fontWeight: 800, color: '#dc2626' }}>+{winDiff}</span>
            )}
            <div style={{ flex: 1, height: 1, backgroundColor: '#d1d5db' }} />
          </div>

          {party2 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
              <LeaderCircle
                party={party2.name}
                stateCode={data.stateCode ?? 'TN'}
                size={60}
                borderColor="#9ca3af"
                borderWidth={3}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <PartyLogo party={party2.name} size={22} />
                  <span style={{ fontSize: 16, fontWeight: 800, color: '#6b7280' }}>
                    {party2.name}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: 36, fontWeight: 900, color: '#9ca3af' }}>{party2.wins}</span>
            </div>
          )}

          {/* Bloc pills */}
          <div style={{ marginTop: 14 }}>
            <div
              style={{
                backgroundColor: '#fef2f2',
                borderLeft: '4px solid #dc2626',
                padding: '8px 12px',
                marginBottom: 6,
                borderRadius: '0 8px 8px 0',
              }}
            >
              <div
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <span style={{ fontSize: 14, fontWeight: 800, color: '#991b1b' }}>DMK Bloc</span>
                <span style={{ fontSize: 22, fontWeight: 900, color: '#dc2626' }}>
                  {dmkBlocWins}
                </span>
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#b91c1c' }}>
                {formatBreakdown(dmkBlocBreakdown)}
              </span>
            </div>
            <div
              style={{
                backgroundColor: '#f0fdf4',
                borderLeft: '4px solid #16a34a',
                padding: '8px 12px',
                borderRadius: '0 8px 8px 0',
              }}
            >
              <div
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <span style={{ fontSize: 14, fontWeight: 800, color: '#14532d' }}>AIADMK Bloc</span>
                <span style={{ fontSize: 22, fontWeight: 900, color: '#16a34a' }}>
                  {aiadmkBlocWins}
                </span>
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#15803d' }}>
                {formatBreakdown(aiadmkBlocBreakdown)}
              </span>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{ width: 240, padding: '14px 20px 14px 16px' }}>
          {/* Voters */}
          <p
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: '#111827',
              textTransform: 'uppercase',
              letterSpacing: 2,
              margin: '0 0 8px 0',
              borderBottom: '2px solid #dc2626',
              paddingBottom: 4,
              display: 'inline-block',
            }}
          >
            Voter Stats
          </p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 30, fontWeight: 900, color: '#111827' }}>
              {data.voters ? formatNum(data.voters.total) : 'N/A'}
            </span>
            {voterGrowth !== null && (
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: 4,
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
                  marginBottom: 6,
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
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#2563eb' }}>
                  {formatNum(data.voters.male)} M
                </span>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#db2777' }}>
                  {formatNum(data.voters.female)} F
                </span>
              </div>
            </>
          )}

          {/* Caste demographics */}
          {data.topCastes.length > 0 && (
            <>
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#111827',
                  textTransform: 'uppercase',
                  letterSpacing: 2,
                  margin: '0 0 10px 0',
                  borderBottom: '2px solid #dc2626',
                  paddingBottom: 4,
                  display: 'inline-block',
                }}
              >
                Demographics (Est.)
              </p>
              {data.topCastes.map((c, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 3,
                    }}
                  >
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#374151' }}>
                      {c.name}
                    </span>
                    <span style={{ fontSize: 18, fontWeight: 800, color: CASTE_COLORS[i] }}>
                      {c.percentage}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      backgroundColor: '#f1f5f9',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: 8,
                        width: `${Math.min(c.percentage * 2, 100)}%`,
                        backgroundColor: CASTE_COLORS[i],
                        borderRadius: 4,
                      }}
                    />
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
